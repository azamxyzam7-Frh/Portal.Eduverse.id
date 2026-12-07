require('dotenv').config({ path: '.env.development.local', quiet: true });
const express = require('express');
const path = require('node:path');
const history = require('./api/quiz-history');
const app = express();
app.use(express.json({ limit: '8kb' }));
app.all('/api/quiz-history', history);
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
for (const file of ['quiz.js', 'eduverse-hero.png', 'eduverse-learning.png']) {
  app.get(`/${file}`, (req, res) => res.sendFile(path.join(__dirname, file)));
}
app.listen(process.env.PORT || 3001, '0.0.0.0', () => console.log(`Eduverse listening on ${process.env.PORT || 3001}`));
