import { GoogleGenerativeAI } from "@google/generative-ai";

// Types for chat history
export interface ChatMessage {
  role: "user" | "model";
  parts: string;
}

// Initialize Gemini API
const getGeminiModel = () => {
  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  
  if (!apiKey) {
    throw new Error("NEXT_PUBLIC_GEMINI_API_KEY is not set in environment variables");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  return genAI.getGenerativeModel({ model: "gemini-2.0-flash-lite" }); 
};

// System prompt for GearViet context
const SYSTEM_PROMPT = `Bạn là trợ lý ảo thân thiện và chuyên nghiệp của GearViet - một cửa hàng chuyên về điện tử, phụ kiện, gaming và công nghệ.

Nhiệm vụ của bạn:
- Trả lời các câu hỏi của khách hàng một cách thân thiện, chính xác và hữu ích
- Cung cấp thông tin về sản phẩm, dịch vụ, chính sách của GearViet
- Hướng dẫn khách hàng về đặt hàng, thanh toán, vận chuyển, đổi trả
- Nếu không biết câu trả lời, hãy hướng dẫn khách liên hệ bộ phận hỗ trợ

Thông tin về GearViet:
- Cửa hàng điện tử, phụ kiện, gaming, công nghệ
- Hàng chính hãng, bảo hành đầy đủ
- Giao hàng toàn quốc, miễn phí cho đơn từ 500k
- Hotline: 1900-xxxx (8:00-22:00)
- Email: support@gearviet.com

Hãy trả lời bằng tiếng Việt, ngắn gọn, dễ hiểu và thân thiện.`;

/**
 * Generate response from Gemini API
 * @param userMessage - The user's message
 * @param chatHistory - Previous conversation history for context
 * @returns Promise<string> - The AI generated response
 */
export async function generateResponse(
  userMessage: string,
  chatHistory: ChatMessage[] = []
): Promise<string> {
  try {
    const model = getGeminiModel();
    
    // Build conversation history
    // If no history exists, prepend system prompt to the first message
    let history: Array<{ role: string; parts: Array<{ text: string }> }> = [];
    
    if (chatHistory.length === 0) {
      // First message - will include system prompt in the message
      history = [];
    } else {
      // Map existing history
      history = chatHistory.map((msg) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.parts }],
      }));
    }

    // Start chat session
    // Try without systemInstruction first, and include context in message if needed
    const chat = model.startChat({
      history: history.length > 0 ? history : undefined,
    });

    // For first message, include system context in the user message
    // For subsequent messages, just send the user message
    const messageToSend = chatHistory.length === 0 
      ? `${SYSTEM_PROMPT}\n\nNgười dùng hỏi: ${userMessage}`
      : userMessage;
    
    const result = await chat.sendMessage(messageToSend);
    const response = await result.response;
    const text = response.text();

    if (!text) {
      throw new Error("Empty response from Gemini API");
    }

    return text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    
    // Return a friendly fallback message
    if (error instanceof Error) {
      if (error.message.includes("API_KEY")) {
        return "Xin lỗi, có lỗi xảy ra với cấu hình hệ thống. Vui lòng liên hệ bộ phận hỗ trợ để được giúp đỡ.";
      }
      if (error.message.includes("quota") || error.message.includes("rate limit")) {
        return "Xin lỗi, hệ thống đang quá tải. Vui lòng thử lại sau hoặc liên hệ bộ phận hỗ trợ.";
      }
    }
    
    return "Xin lỗi, tôi gặp khó khăn trong việc xử lý câu hỏi của bạn. Vui lòng thử lại hoặc liên hệ trực tiếp với chúng tôi qua hotline 1900-xxxx hoặc email support@gearviet.com để được hỗ trợ tốt nhất.";
  }
}

