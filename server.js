const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/generate-grant', (req, res) => {
  const { idea = '', doc_type = 'Grant Narrative', amount = '', language = 'English' } = req.body;
  if (!idea.trim() || !amount.trim()) {
    return res.status(400).json({ error: 'Missing idea or amount' });
  }
  const text = `Grant Proposal Summary\nRequested Amount: ${amount}\nLanguage: ${language}\n\nIdea: ${idea}`;
  res.json({ result: text });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
