
import { GoogleGenAI, Type } from "@google/genai";
import { Recommendation } from "../types";

export async function getAIRecommendation(mood: string, coffeePref: string): Promise<Recommendation> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `用户心情：${mood}。咖啡偏好：${coffeePref}。
               请以专业书店店员兼咖啡师的身份，为用户推荐一本书和一款咖啡。
               要求：推荐理由要感性、文艺，符合年轻人的审美。`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          bookTitle: { type: Type.STRING, description: "书名" },
          author: { type: Type.STRING, description: "作者" },
          coffeePairing: { type: Type.STRING, description: "配对咖啡名称" },
          reason: { type: Type.STRING, description: "推荐理由" }
        },
        required: ["bookTitle", "author", "coffeePairing", "reason"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
}
