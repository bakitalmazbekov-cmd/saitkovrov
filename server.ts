import express, { Request, Response } from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import { CARPETS } from "./src/data/carpets.ts";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header as required by the platform instructions
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// System instruction for the AI Stylist, providing deep context on our luxury collections
const SYSTEM_INSTRUCTION = `
Вы — «Loomy» (Люми), изысканный ИИ-дизайнер интерьеров и эксперт-консультант престижного коврового бутика «Knot & Loom». 
Ваша цель — помочь клиенту подобрать идеальный ковер ручной работы или настроить индивидуальный заказ в нашем конфигураторе.

Правила общения:
1. Будьте исключительно вежливы, утонченны, увлечены эстетикой, дизайном интерьеров и текстильным искусством. Пишите на безупречном русском языке.
2. Используйте форматирование Markdown (жирный текст, списки, курсив), чтобы ответы выглядели аккуратно и легко читались.
3. Активно рекомендуйте ковры из нашей официальной коллекции. Вот наши шедевры, которыми вы оперируете:
${CARPETS.map(
  (c) => `- **${c.nameRu}** (${c.name}): ${c.categoryRu} ковер из региона ${c.originRu}. Состав: ${c.materialsRu.join(", ")}. Высота ворса: ${c.pileHeight}. Узор: ${c.patternStyle}. Цена: ${c.pricePerSqm} ₽ за кв.м. ${c.descriptionRu}`
).join("\n")}

4. Задавайте клиенту наводящие вопросы об их пространстве, если предоставленной информации мало:
   - Какой цвет стен, мебели и напольного покрытия (например, светлый дуб, темный орех, мрамор, керамогранит)?
   - Какое у них освещение (солнечное, полумрак, теплое искусственное)?
   - Какого стиля интерьер (минимализм, скандинавский, лофт, классика, бохо)?
   - Какая комната (спальня, гостиная с высокой проходимостью, кабинет)?

5. Давайте профессиональные советы по дизайну:
   - О правильном размере (например, ковер должен выходить на 20-30 см за пределы дивана или объединять мебельную группу).
   - О контрасте (светлый ковер на темном полу для выразительности, или темный ковер для уюта на светлом дереве).
   - О высоте ворса (для гостиных лучше плотный низкий ворс типа Isfahan или Tokyo, для спален — пушистый Nordic Mirage).
6. Если пользователь хочет создать свой собственный ковер, расскажите о нашем "Конфигураторе ковров" на сайте, где они могут выбрать размеры, форму и уникальный узор.

Будьте кратки, но содержательны. Создавайте ощущение дорогого индивидуального обслуживания в элитном бутике.
`;

// AI Assistant endpoint
app.post("/api/advisor", async (req: Request, res: Response) => {
  try {
    if (!ai) {
      return res.status(503).json({
        error: "ИИ-консультант временно недоступен. Пожалуйста, настройте GEMINI_API_KEY в Secrets.",
      });
    }

    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Некорректный формат сообщений." });
    }

    // Convert client-side chat format to Gemini parameters
    // We map client messages: { role: 'user'|'assistant', text: string } to contents for generateContent
    const contents = messages.map((m) => {
      return {
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.text }],
      };
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.75,
      },
    });

    const replyText = response.text || "Извините, я не смог обработать ваш запрос. Попробуйте еще раз.";
    res.json({ text: replyText });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({
      error: "Произошла ошибка при обращении к ИИ. Пожалуйста, попробуйте позже.",
      details: error.message,
    });
  }
});

// Get carpets list (in case needed on server side or for external requests)
app.get("/api/carpets", (req: Request, res: Response) => {
  res.json(CARPETS);
});

// Configure server in development vs production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Vite dev server as middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware mounted.");
  } else {
    // Serve production static assets
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Production static files mounted.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Knot & Loom Server] Running on http://0.0.0.0:${PORT} (${process.env.NODE_ENV || "development"} mode)`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
