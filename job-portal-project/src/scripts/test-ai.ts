import "dotenv/config";
import { ChatAnthropic } from "@langchain/anthropic";
import { HumanMessage, AIMessage, SystemMessage, BaseMessage, ToolMessage } from "@langchain/core/messages";
import { ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts";
import z from "zod";
import { tool } from "@langchain/core/tools";
async function main() {
    const model = new ChatAnthropic({
        model: "claude-sonnet-5", // hoặc model bạn muốn dùng
    });

    // const prompt = ChatPromptTemplate.fromMessages([
    //     ["system", "Bạn là một {role}. Hãy trả lời ngắn gọn, đúng trọng tâm."],
    //     new MessagesPlaceholder("chat_history"),
    //     ["human", "{input}"],
    // ]);

    // const ReviewSchema = z.object({
    //     sentiment: z.enum(["positive", "negative", "neutral"]).describe("Cảm xúc tổng thể của đánh giá"),
    //     score: z.number().min(1).max(10).describe("Điểm đánh giá từ 1 đến 10"),
    //     keywords: z.array(z.string()).describe("Danh sách các từ khóa chính được nhắc đến"),
    //     summary: z.string().describe("Tóm tắt đánh giá trong 1 câu ngắn gọn"),
    // });

    // const structuredModel = model.withStructuredOutput(ReviewSchema);

    // const formattedMessages = await prompt.invoke({
    //     role: "chuyên gia kiến trúc phần mềm",
    //     chat_history: [
    //         new HumanMessage("Microservices là gì?"),
    //         new AIMessage("Là kiến trúc chia ứng dụng thành các dịch vụ nhỏ, độc lập."),
    //     ],
    //     input: "Nhược điểm lớn nhất của nó là gì?",
    // });

    // // Kết quả trả về chính là một AIMessage (Assistant message)
    // const response = await structuredModel.invoke(formattedMessages);
    // console.log(response);


    //TOOL

    const WeatherAdviceSchema = z.object({
        city: z.string().describe("Tên thành phố"),
        temperature: z.number().describe("Nhiệt độ hiện tại (độ C)"),
        condition: z.string().describe("Tình trạng thời tiết"),
        outfit_suggestion: z.string().describe("Gợi ý trang phục phù hợp"),
        bring_umbrella: z.boolean().describe("Có cần mang theo ô/dù không"),
    });

    const getWeather = tool(
        async ({ city }) => {
            // Giả lập gọi API thời tiết thực tế
            if (city.toLowerCase().includes("hà nội")) {
                return JSON.stringify({ temp: 18, condition: "Mưa phùn" });
            }
            return JSON.stringify({ temp: 28, condition: "Nắng nhẹ" });
        },
        {
            name: "get_weather",
            description: "Lấy thông tin thời tiết hiện tại của một thành phố.",
            schema: z.object({
                city: z.string().describe("Tên thành phố cần tra cứu, ví dụ: Hà Nội, Đà Nẵng"),
            }),
        }
    );

    const modelWithTools = model.bindTools([getWeather]);
    const structuredModel = model.withStructuredOutput(WeatherAdviceSchema);

    const messages: BaseMessage[] = [
        new SystemMessage("Bạn là trợ lý thời tiết. Luôn dùng công cụ để tra cứu dữ liệu thực tế."),
        new HumanMessage("Thời tiết Hà Nội hôm nay thế nào?"),
    ];

    const aiMessage = await modelWithTools.invoke(messages);
    messages.push(aiMessage);

    if (aiMessage.tool_calls && aiMessage.tool_calls.length > 0) {
        for (const toolCall of aiMessage.tool_calls) {
            if (toolCall.name === "get_weather") {
                const toolResult = await getWeather.invoke(toolCall.args as { city: string });

                // Đóng gói kết quả thành ToolMessage kèm đúng tool_call_id
                messages.push(
                    new ToolMessage({
                        tool_call_id: toolCall.id!,
                        content: toolResult,
                    })
                );
            }
        }

        // 5. Lần gọi 2: Gửi lại toàn bộ lịch sử (đã có ToolMessage) để AI tổng hợp câu trả lời
        const finalJson = await structuredModel.invoke(messages);
        console.log(finalJson);

    }
}


main();

//Duyệt công ty
// - Quét các công ty đang pending
// - Gửi AI -> AI trả về quyết định
// + Từ chối -> nhận json
// + Cần con người xác nhận -> nhận json
// + Yêu cầu nhà tuyển dụng bổ sung thông tin