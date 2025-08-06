const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.post('/search', (req, res) => {
  const { query } = req.body;

  // Log to console or file
  const entry = { query, timestamp: new Date().toISOString() };
  fs.appendFileSync('queries.json', JSON.stringify(entry) + '\n');

  res.json({ message: `Search query '${query}' received.` });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
