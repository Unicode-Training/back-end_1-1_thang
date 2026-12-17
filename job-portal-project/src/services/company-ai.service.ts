import { ChatAnthropic } from "@langchain/anthropic";
import z from "zod";
import { prisma } from "../libs/prisma";
import { tool } from "@langchain/core/tools";
import { HumanMessage, SystemMessage, BaseMessage, ToolMessage } from "@langchain/core/messages";

export const CompanyAIService = {
    async autoReviewCompanyPending() {
        const companyList = await prisma.company.findMany({
            select: {
                id: true
            },
            where: {
                verificationStatus: "PENDING"
            }
        });
        for (const company of companyList) {
            await this.approveCompany(company.id);
        }
    },
    getCompanyById(id: number) {
        return prisma.company.findUnique({
            where: {
                id
            },
            include: {
                companyDocuments: true,
                companyAddresses: true,
                industry: true,
                scale: true
            }
        })
    },
    async approveCompany(id: number) {

        const model = new ChatAnthropic({
            model: "claude-sonnet-5", // hoặc model bạn muốn dùng
        });

        const getCompany = tool(
            async ({ companyId }) => {
                const company = await this.getCompanyById(companyId);
                return JSON.stringify(company)
            },
            {
                name: "get_company",
                description: "Lấy thông tin của 1 công ty dựa vào ID công ty",
                schema: z.object({
                    companyId: z.number().describe("ID của công ty trên Database"),
                }),
            }
        );

        const outputSchema = z.object({
            score: z.number().describe(`Điểm số sau khi đánh giá. Thang điểm từ 0 đến 10`),
            needAdd: z.string().describe(`Thông tin cần nhà tuyển dụng bổ sung thêm thông tin để được xét duyệt`).optional(),
            status: z.enum(['REJECTED', 'ADMIN_REVIEW', 'EMPLOYER_REQUIRED']).describe(`Trạng thái sau khi xem xét. REJECTED - Đã tự động từ chối, ADMIN_REVIEW - Cần admin xác nhận và tự xét duyệt dựa vào điểm số, EMPLOYER_REQUIRED - Cần nhà tuyển dụng bổ sung thêm thông tin`),
            rejectedReason: z.string().describe(`Lý do nếu có quyết định từ chối`).optional(),
            review: z.string().optional().describe(`Đánh giá sau khi đã kiểm tra xong. Chỉ trả về khi trạng thái là: ADMIN_REVIEW`)
        });


        const modelWithTools = model.bindTools([getCompany]);

        const structuredModel = model.withStructuredOutput(outputSchema);
        const messages: BaseMessage[] = [
            new SystemMessage(`
                Bạn là 1 người xét duyệt công ty trong 1 hệ thống tuyển dụng.
                Hãy đọc toàn bộ thông tin từ tool: get_company và kiểm tra thông tin trên đó xem có đầy đủ và hợp lệ không?
                Các thông tin phải đầy đủ:
                1. Thông tin cơ bản của công ty: Tên, logo, mã số thuế, mô tả ngắn, mô tả chi tiết
                2. Tài liệu liên quan đến công ty (Giấy phép kinh doanh hoặc quyết định mã số thuế), địa chỉ công ty
                Các ràng buộc: 
                1. Thông tin phải rõ ràng, chi tiết, không chấp nhận viết tắt. Trừ 1 số trường hợp: Công ty TNHH, công ty CP, GPKD
                2. Nếu các nội dung mang tính cợt nhả, trái với thuần phong mỹ tục hãy trả về trạng thái "REJECTED"
                3. Nếu thiếu thông tin hãy yêu cầu nhà tuyển dụng bổ sung rõ ràng qua ở trường "needAdd"
                4. Nếu đã đầy đủ thông tin và hợp lệ, hãy trả về trạng thái "ADMIN_REVIEW". TUYỆT ĐỐI không được tự ý quyết định phê duyệt
            `),
            new HumanMessage(`Kiểm tra công ty có ID là ${id}`),
        ];

        const aiMessage = await modelWithTools.invoke(messages);

        messages.push(aiMessage);

        if (aiMessage.tool_calls && aiMessage.tool_calls.length > 0) {
            for (const toolCall of aiMessage.tool_calls) {
                if (toolCall.name === "get_company") {
                    const toolResult = await getCompany.invoke(toolCall.args as { companyId: number });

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
                await prisma.company.update({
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
                await prisma.company.update({
                    where: {
                        id
                    },
                    data: {
                        reasonReview: finalJson.needAdd!,
                        employerUpdateStaus: false
                    }
                })
            }

        }

    }
}

//Lần 1: 
// - Khi công ty mới đăng ký: Chưa có reasonReview, employerUpdateStaus = 0
// - AI sẽ quét các company có verificationStatus = PENDING, reasonReview = null -> Update lại vào reasonReview

//Lần 2: 
// - AI quét các company có verificationStatus = PENDING, employerUpdateStaus = 

//Lưu ý: Có cơ chế bảo vệ (Tối đa 3 lần chỉnh sửa). Sau 3 lần con người can thiệp