import { GoogleGenAI, Type } from "@google/genai";
import type { ChapterResult } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const chapterResultSchema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "Краткий пересказ главы из 3-5 ключевых предложений, передающий основную суть."
    },
    keywords: {
      type: Type.ARRAY,
      description: "Список из 5 ключевых слов с определениями.",
      items: {
        type: Type.OBJECT,
        properties: {
          word: {
            type: Type.STRING,
            description: "Ключевое слово."
          },
          definition: {
            type: Type.STRING,
            description: "Краткое и понятное определение слова в контексте главы."
          }
        },
        required: ["word", "definition"]
      }
    },
    discussionQuestions: {
      type: Type.ARRAY,
      description: "Список из 3 продуманных вопросов для обсуждения, которые стимулируют критическое мышление.",
      items: {
        type: Type.STRING
      }
    },
    quiz: {
      type: Type.ARRAY,
      description: "Список из 3 вопросов для викторины 'заполни пропуск'.",
      items: {
        type: Type.OBJECT,
        properties: {
          question: {
            type: Type.STRING,
            description: "Предложение из текста с одним пропущенным важным словом, замененным на '_____'"
          },
          answer: {
            type: Type.STRING,
            description: "Пропущенное слово."
          }
        },
        required: ["question", "answer"]
      }
    },
    entities: {
      type: Type.OBJECT,
      properties: {
        characters: {
          type: Type.ARRAY,
          description: "Уникальные имена персонажей, упомянутые в главе.",
          items: {
            type: Type.STRING
          }
        },
        locations: {
          type: Type.ARRAY,
          description: "Уникальные названия мест, упомянутые в главе.",
          items: {
            type: Type.STRING
          }
        }
      },
      required: ["characters", "locations"]
    }
  },
  required: ["summary", "keywords", "discussionQuestions", "quiz", "entities"]
};


const createChapterPrompt = (chapterText: string) => `
Проанализируй следующий текст главы из художественного произведения на русском языке. Твоя задача - выступить в роли "Помощника Учителя" и сгенерировать учебные материалы на основе этого текста.

Текст главы:
---
${chapterText}
---

Сгенерируй следующие материалы:
- Краткий пересказ: 3-5 ключевых предложений, передающих основную суть.
- Ключевые слова: 5 значимых для понимания главы слов с краткими и понятными определениями.
- Вопросы для обсуждения: 3 продуманных вопроса, которые стимулируют критическое мышление (например, о мотивах персонажей, символизме, главной идее), а не просто на знание текста.
- Викторина: 3 вопроса в формате "заполни пропуск", где в предложении из текста пропущено важное слово.
- Сущности: списки уникальных персонажей и мест, упомянутых в главе. Если персонажей или мест нет, верни пустой массив.

Все текстовые значения должны быть на русском языке.
`;

const splitIntoChapters = (text: string): string[] => {
  // Split by common chapter headings like "Глава 1", "ГЛАВА I", or just Roman numerals
  const chapterRegex = /\n\s*(?:Глава\s+[\dIVXLC]+|[IVXLC]+)\s*\n/gi;
  const chapters = text.split(chapterRegex).map(ch => ch.trim()).filter(ch => ch.length > 500); // Filter out empty parts and intros
  return chapters.length > 0 ? chapters : [text]; // If no chapters found, treat the whole text as one chapter
};

export const generateMaterialsForBook = async (bookText: string): Promise<ChapterResult[]> => {
  const chapters = splitIntoChapters(bookText);
  
  const processChapter = async (chapterText: string): Promise<ChapterResult> => {
    let jsonText = '';
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: createChapterPrompt(chapterText),
        config: {
          responseMimeType: "application/json",
          responseSchema: chapterResultSchema,
          temperature: 0.5,
        },
      });
      jsonText = response.text.trim();
      return JSON.parse(jsonText) as ChapterResult;
    } catch (error) {
      console.error("Error processing chapter with Gemini:", error);
       if (jsonText) {
          console.error("Problematic response text from model:", jsonText);
      }
      throw new Error("Failed to generate materials for a chapter. The model returned an invalid or unparsable response.");
    }
  };

  const results = await Promise.all(chapters.map(processChapter));
  return results;
};
