// server.js (Node.js Express Backend Proxy for Hugging Face API)

const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const HF_API_URL = 'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium';
const HF_API_KEY = process.env.HUGGINGFACE_API_KEY; // set in .env

app.post('/chat', async (req, res) => {
  const userMessage = req.body.message;

  try {
    const hfResponse = await fetch(HF_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${HF_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ inputs: userMessage })
    });

    const data = await hfResponse.json();
    if (data.generated_text) {
      res.json({ reply: data.generated_text });
    } else {
      res.json({ reply: 'Sorry, no response from the model.' });
    }
  } catch (err) {
    console.error('Chatbot error:', err);
    res.status(500).json({ reply: 'Server error. Try again later.' });
  }
});

app.listen(PORT, () => {
  console.log(`🤖 Chatbot proxy server running on http://localhost:${PORT}`);
});
