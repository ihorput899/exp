import dotenv from "dotenv";
dotenv.config(); // 👈 гарантируем, что переменные доступны

import { GoogleGenerativeAI } from "@google/generative-ai";
import OpenAI from "openai";
import Anthropic from "@anthropic-ai/sdk";


const geminiApiKey = process.env.GEMINI_API_KEY;
const openaiApiKey = process.env.OPENAI_API_KEY;
const anthropicApiKey = process.env.ANTHROPIC_API_KEY;

export const aiService = {
  isModelAvailable(model: string) {
    switch (model) {
      case "gemini":
        return !!geminiApiKey;
      case "openai":
        return !!openaiApiKey;
      case "anthropic":
        return !!anthropicApiKey;
      default:
        return false;
    }
  },

  async chat(messages: { role: string; content: string }[], config: { model: string; modelName: string }) {
    if (config.model === "gemini") {
      if (!geminiApiKey) throw new Error("GEMINI_API_KEY не найден");

      try {
        const genAI = new GoogleGenerativeAI(geminiApiKey);
        const model = genAI.getGenerativeModel({ model: config.modelName });
        const prompt = messages.map(m => `${m.role}: ${m.content}`).join("\n");

        const result = await model.generateContent(prompt);

        // ✅ Новый формат получения текста
        const text = result.response?.candidates?.[0]?.content?.parts?.[0]?.text
          || result.response?.text()
          || "⚠️ Gemini не вернул текстовый ответ";

        return {
          model: config.modelName,
          content: text,
        };
      } catch (err: any) {
        console.error("Gemini API error:", err);
        throw new Error(`Ошибка при обращении к Gemini API: ${err.message}`);
      }
    }

    if (config.model === "openai") {
      if (!openaiApiKey) throw new Error("OPENAI_API_KEY не найден");

      const client = new OpenAI({ apiKey: openaiApiKey });
      const completion = await client.chat.completions.create({
        model: config.modelName,
        messages,
      });

      return {
        model: config.modelName,
        content: completion.choices[0].message?.content || "",
      };
    }

    if (config.model === "anthropic") {
      if (!anthropicApiKey) throw new Error("ANTHROPIC_API_KEY не найден");

      const client = new Anthropic({ apiKey: anthropicApiKey });
      const completion = await client.messages.create({
        model: config.modelName,
        messages,
      });

      return {
        model: config.modelName,
        content: completion.content[0]?.text || "",
      };
    }

    throw new Error(`Неизвестная модель: ${config.model}`);
  },
};
