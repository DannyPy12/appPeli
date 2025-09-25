// server.js
const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const LM_STUDIO_URL = "http://127.0.0.1:1234/v1/completions";

app.post("/api/summarize", async (req, res) => {
  try {
    const { description } = req.body;
    const response = await axios.post(LM_STUDIO_URL, {
      model: "openai/gpt-oss-20b",
      prompt: `Resume esta película en 3 frases: ${description}`,
      max_tokens: 150,
    });
    res.json(response.data);
  } catch (err) {
    console.error("Error completo de LM Studio:", err.response?.data || err.message);
    res.status(500).json({ error: "Error consultando LM Studio" });
  }
});



const PORT = 3000;
app.listen(PORT, () => console.log(`Backend corriendo en http://localhost:${PORT}`));
