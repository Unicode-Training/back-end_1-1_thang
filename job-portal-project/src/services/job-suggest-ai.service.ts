import { ChatAnthropic } from "@langchain/anthropic";
import z from "zod";
import { prisma } from "../libs/prisma";
import { tool } from "@langchain/core/tools";
import { HumanMessage, SystemMessage, BaseMessage, ToolMessage } from "@langchain/core/messages";

export const JobSuggestAIService = {
    async autoSuggestJob() {
        const candidateList = await prisma.candidate.findMany();
        for (const candidate of candidateList) {
            await this.suggestJobs(candidate.id);
        }
    },
    getCandidateById(id: number) {
        return prisma.candidate.findUnique({
            where: {
                id,
            },
            include: {
                candidateExps: true,
                candidateEducations: true,
                candidateSkills: {
                    include: {
                        skill: true
                    }
                },
                province: true,
                ward: true
            }
        })
    },
    getAllJobs() {
        return prisma.job.findMany({
            where: {
                verificationStatus: "APPROVE",
            },
            include: {
                address: true,
                level: true,
                exp: true,
                salary: true,
                work: true,
                jobInterests: {
                    include: {
                        interest: true
                    }
                },
                jobSkills: {
                    include: {
                        skill: true
                    }
                }
            }
        });
    },
    async suggestJobs(id: number) {

        const model = new ChatAnthropic({
            model: "claude-sonnet-5", // hoặc model bạn muốn dùng
        });

        const getCandidate = tool(
            async ({ candidateId }) => {
                const candidate = await this.getCandidateById(candidateId);
                return JSON.stringify(candidate)
            },
            {
                name: "get_candidate",
                description: "Lấy thông tin của 1 candidate dựa vào ID",
                schema: z.object({
                    candidateId: z.number().describe("ID của candidate trên Database"),
                }),
            }
        );

        const getListJobs = tool(
            async () => {
                const jobs = await this.getAllJobs();
                return JSON.stringify(jobs)
            },
            {
                name: "get_list_job",
                description: "Lấy danh sách jobs từ Database",
            }
        );

        const outputSchema = z.object({
            jobs: z.array(z.number()).describe(`Danh sách job ID gợi ý`),
        });


        const modelWithTools = model.bindTools([getCandidate, getListJobs]);

        const structuredModel = model.withStructuredOutput(outputSchema);
        const messages: BaseMessage[] = [
            new SystemMessage(`
                Bạn là trợ lý có nhiệm vụ phân tích hồ sơ ứng viên và đưa ra gợi ý các job phù hợp.
                Hãy đọc toàn bộ thông tin từ tool: get_candidate, get_list_job sau đó tìm ra các job phù hợp với ứng viên.
                Trả về thông tin danh sách các job ID tìm được
            `),
            new HumanMessage(`Tìm các job phù hợp cho ứng viên có ID là: ${id}`),
        ];

        const aiMessage = await modelWithTools.invoke(messages);

        messages.push(aiMessage);


        if (aiMessage.tool_calls && aiMessage.tool_calls.length > 0) {
            for (const toolCall of aiMessage.tool_calls) {
                if (toolCall.name === "get_candidate") {
                    const toolResult = await getCandidate.invoke(toolCall.args as { candidateId: number });

                    messages.push(
                        new ToolMessage({
                            tool_call_id: toolCall.id!,
                            content: toolResult,
                        })
                    );
                }

                if (toolCall.name === "get_list_job") {
                    const toolResult = await getListJobs.invoke(toolCall.args);
                    messages.push(
                        new ToolMessage({
                            tool_call_id: toolCall.id!,
                            content: toolResult,
                        })
                    );
                }
            }

            const finalJson = await structuredModel.invoke(messages);

            //Xử lý logic
            await prisma.jobSuggest.createMany({
                data: finalJson.jobs.map(val => ({
                    jobId: val,
                    candidateId: id
                }))
            })

        }

    }
}