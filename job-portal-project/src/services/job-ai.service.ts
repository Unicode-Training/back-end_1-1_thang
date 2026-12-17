import { ChatAnthropic } from "@langchain/anthropic";
import z from "zod";
import { prisma } from "../libs/prisma";
import { tool } from "@langchain/core/tools";
import { HumanMessage, SystemMessage, BaseMessage, ToolMessage } from "@langchain/core/messages";

export const JobAIService = {
    async autoReviewJobPending() {
        const jobs = await prisma.job.findMany({
            select: {
                id: true
            },
            where: {
                verificationStatus: 'PENDING'
            }
        });
        for (const job of jobs) {
            await this.approveJob(job.id);
        }
    },
    getJobById(id: number) {
        return prisma.job.findUnique({
            where: {
                id
            },
            include: {
                level: true,
                exp: true,
                salary: true,
                work: true,
                jobInterests: true,
                jobSkills: true
            }
        })
    },
    async approveJob(id: number) {
        const model = new ChatAnthropic({
            model: "claude-sonnet-5", // hoặc model bạn muốn dùng
        });

        const getJob = tool(
            async ({ jobId }) => {
                const job = await this.getJobById(jobId);
                return JSON.stringify(job)
            },
            {
                name: "get_job",
                description: "Lấy thông tin của 1 job dựa vào ID",
                schema: z.object({
                    jobId: z.number().describe("ID của job trên Database"),
                }),
            }
        );

        const outputSchema = z.object({
            score: z.number().describe(`Điểm số sau khi đánh giá. Thang điểm từ 0 đến 10`),
            needAdd: z.string().describe(`Thông tin cần nhà tuyển dụng bổ sung thêm thông tin để được xét duyệt`).optional(),
            status: z.enum(['REJECTED', 'APPROVE', 'EMPLOYER_REQUIRED']).describe(`Trạng thái sau khi xem xét. REJECTED - Đã tự động từ chối, APPROVE - Đã tự động duyệt, EMPLOYER_REQUIRED - Cần nhà tuyển dụng bổ sung thêm thông tin`),
            rejectedReason: z.string().describe(`Lý do nếu có quyết định từ chối`).optional(),
            review: z.string().optional().describe(`Đánh giá sau khi đã kiểm tra xong. Chỉ trả về khi trạng thái là: APPROVE`)
        });


        const modelWithTools = model.bindTools([getJob]);

        const structuredModel = model.withStructuredOutput(outputSchema);
        const messages: BaseMessage[] = [
            new SystemMessage(`
                Bạn là 1 người xét duyệt tin tuyển dụng trong 1 hệ thống tuyển dụng.
                Hãy đọc toàn bộ thông tin từ tool: get_job và kiểm tra thông tin trên đó xem có đầy đủ và hợp lệ không?
                Các thông tin phải đầy đủ:
                Tên, mô tả, yêu cầu, mức lương, hình thức làm việc, kinh nghiệm, phúc lợi, kỹ năng, cấp độ,...
                Các ràng buộc: 
                1. Thông tin phải rõ ràng, chi tiết, không chấp nhận viết tắt. Trừ 1 số trường hợp liên quan đến thuật ngữ chuyên ngành
                2. Nếu các nội dung mang tính cợt nhả, trái với thuần phong mỹ tục hãy trả về trạng thái "REJECTED"
                3. Nếu thiếu thông tin hãy yêu cầu nhà tuyển dụng bổ sung rõ ràng qua ở trường "needAdd"
                4. Nếu đã đầy đủ thông tin và hợp lệ, hãy trả về trạng thái "APPROVE"
            `),
            new HumanMessage(`Kiểm tra job có ID là ${id}`),
        ];

        const aiMessage = await modelWithTools.invoke(messages);

        messages.push(aiMessage);

        if (aiMessage.tool_calls && aiMessage.tool_calls.length > 0) {
            for (const toolCall of aiMessage.tool_calls) {
                if (toolCall.name === "get_job") {
                    const toolResult = await getJob.invoke(toolCall.args as { jobId: number });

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
            if (finalJson.status === 'REJECTED') {
                await prisma.job.update({
                    where: {
                        id
                    },
                    data: {
                        verificationStatus: "REJECTED",
                        reasonRejected: finalJson.rejectedReason!
                    }
                })
            }

            if (finalJson.status === 'EMPLOYER_REQUIRED') {
                await prisma.jobApproveLog.create({
                    data: {
                        jobId: id,
                        updateRequired: finalJson.needAdd!
                    }
                })
            }

            if (finalJson.status === 'APPROVE') {
                await prisma.job.update({
                    where: { id },
                    data: {
                        verificationStatus: "APPROVE"
                    }
                })
            }
        }

    }
}
