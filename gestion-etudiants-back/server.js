const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Test route
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Bonjour depuis le backend' });
});

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
