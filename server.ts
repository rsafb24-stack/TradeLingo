import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API
const apiKey = process.env.GEMINI_API_KEY || "";
let ai: GoogleGenAI | null = null;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  } catch (err) {
    console.error("Failed to initialize GoogleGenAI:", err);
  }
}

// Health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", aiEnabled: !!ai });
});

// AI Trade Tutor Endpoint ("Ask Lingo")
app.post("/api/ai/tutor", async (req, res) => {
  try {
    const { userQuestion, context } = req.body;

    if (!ai) {
      // Fallback intelligent response if AI key is not configured
      return res.json({
        answer: `Lingo Coach says: "${userQuestion}" is a great trading question! In financial markets, always remember to define your risk-to-reward ratio before entering any position. Support acts as a price floor, while Resistance acts as a price ceiling. Keep practicing in the TradeArena!`,
        suggestedNextTopic: "Support & Resistance Mechanics"
      });
    }

    const systemInstruction = `You are "Lingo the Bull", an energetic, encouraging, expert financial and trading coach for the TradeLingo app (Duolingo for Finance).
Keep answers punchy, clear, accessible to retail beginners, and under 150 words.
Structure your response with:
1. Energetic Coach opening.
2. Direct, actionable explanation.
3. 1 Key Rule or Golden Takeaway.
Context provided: ${context || "General financial & trading query"}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: userQuestion,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const answerText = response.text || "Keep learning and practicing in TradeLingo!";
    res.json({ answer: answerText });
  } catch (error: any) {
    console.error("Error calling Gemini API for AI Tutor:", error);
    res.status(500).json({
      answer: "Lingo is momentarily recalculating market charts! Remember: always manage your risk and keep a 1:2 risk-to-reward ratio.",
      error: error.message
    });
  }
});

// AI Portfolio & Trade Reviewer
app.post("/api/ai/analyze-trade", async (req, res) => {
  try {
    const { portfolio, recentTrade } = req.body;

    if (!ai) {
      return res.json({
        feedback: "Solid paper trade execution! You are building good discipline by using virtual capital. Keep monitoring your win rate and position sizing."
      });
    }

    const systemInstruction = `You are Lingo, the TradeLingo AI Portfolio Guardian. Review the user's paper trade or portfolio metrics and provide 2-3 sentences of supportive, actionable feedback. Focus on risk management, FOMO prevention, and stop-loss rules.`;

    const promptText = `Portfolio Metrics: Cash $${portfolio?.cashBalance}, Total Value $${portfolio?.portfolioValue}, Win Rate: ${portfolio?.analytics?.winRate}%.
Recent Trade: ${JSON.stringify(recentTrade || {})}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: promptText,
      config: {
        systemInstruction,
        temperature: 0.6,
      },
    });

    res.json({ feedback: response.text || "Great effort! Always stick to your risk management strategy." });
  } catch (error: any) {
    console.error("Error analyzing trade:", error);
    res.json({ feedback: "Order processed! Remember to keep your Stop-Loss tight and protect your virtual capital!" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`TradeLingo Server running on http://localhost:${PORT}`);
  });
}

startServer();
