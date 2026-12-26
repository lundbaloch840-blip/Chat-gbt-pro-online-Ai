const express = require("express");
const path = require("path");

const app = express();
app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({ online: true, aiConfigured: Boolean(process.env.OPENAI_API_KEY) });
});

app.post("/api/chat", async (req, res) => {
  try {
    const message = typeof req.body.message === "string" ? req.body.message.trim() : "";
    if (!message || message.length > 2000) {
      return res.status(400).json({ error: "Enter a message up to 2000 characters." });
    }
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: "AI is not configured on the server yet." });
    }

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        instructions: "You are a helpful gaming companion. Give safe Free Fire gameplay explanations, weapon information, fair-play practice routines, and device performance tips. Do not help with cheats, aimbots, anti-cheat bypass, malware, or game tampering.",
        input: message,
        max_output_tokens: 500
      })
    });

    const data = await response.json();
    if (!response.ok) {
      console.error("AI API error:", data);
      return res.status(502).json({ error: "AI provider error. Check the server API configuration." });
    }

    const reply = (data.output || [])
      .flatMap(item => item.content || [])
      .filter(item => item.type === "output_text")
      .map(item => item.text)
      .join("\n")
      .trim();

    res.json({ reply: reply || "I couldn't generate a reply. Please try again." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Unexpected server error." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`CHATGPT PRO AI server listening on ${port}`));
