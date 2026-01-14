
import { GoogleGenAI } from "@google/genai";

export const aiService = {
  generateBio: async (currentBio: string, name: string): Promise<string> => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Hãy viết lại tiểu sử chuyên nghiệp hơn cho ${name}. Tiểu sử hiện tại: "${currentBio}". Yêu cầu: Ngắn gọn, thu hút, làm nổi bật sự nhiệt huyết của sinh viên CNTT Đại học Gia Định. Chỉ trả về đoạn text tiểu sử, không thêm lời dẫn.`,
      });
      return response.text || currentBio;
    } catch (error) {
      console.error("AI Error:", error);
      return currentBio;
    }
  }
};
