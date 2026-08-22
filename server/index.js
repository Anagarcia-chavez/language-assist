const express = require('express');
const cors = require('cors');

const app = express();
const vocabRoutes = require('./routes/vocab');
app.use('/api/vocab', vocabRoutes);
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));