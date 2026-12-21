
require("dotenv").config();

const express = require("express");
const path = require("path");
const OpenAI = require("openai");
const { rateLimit } = require("express-rate-limit");

const app = express();
const PORT = process.env.PORT || 3000;

if (!process.env.OPENAI_API_KEY) {
  console.error("Missing OPENAI_API_KEY environment variable.");
  process.exit(1);
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/api/chat", rateLimit({
  windowMs: 60 * 1000,
  limit: 15,
  message: { error: "Too many messages. Please wait a minute." }
}));

app.post("/api/chat", async (req, res) => {
  try {
    const messages = req.body.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: "Please enter a message."
      });
    }

    const safeMessages = messages.slice(-10);

    for (const msg of safeMessages) {
      if (
        !msg ||
        !["user", "assistant"].includes(msg.role) ||
        typeof msg.content !== "string" ||
        msg.content.length > 2000
      ) {
        return res.status(400).json({
          error: "Invalid message."
        });
      }
    }

    const response = await openai.responses.create({
      model: "gpt-5.5",
      instructions: `
You are BloxBot, a friendly AI assistant specializing in Roblox.

Your job is to:
- Answer Roblox questions.
- Explain Roblox games and mechanics.
- Help with Roblox Studio.
- Write and explain Luau scripts.
- Help debug coding errors.
- Give tips for Roblox experiences.

Be friendly, clear, and helpful.
Use simple explanations for beginners.
Never pretend you know something if you are unsure.
Do not claim to access live Roblox data unless a tool provides it.
Do not ask users for their Roblox passwords or private information.
For current game updates or prices, explain that your information may be outdated.
Remember that you are an unofficial fan-made assistant.
      `,
      input: safeMessages.map(msg => ({
        role: msg.role,
        content: msg.content
      }))
    });

    res.json({
      reply: response.output_text || "I couldn't generate an answer."
    });

  } catch (error) {
    console.error("AI Error:", error.message);

    res.status(500).json({
      error: "The AI couldn't respond. Please try again."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Roblox AI running on port ${PORT}`);
});

