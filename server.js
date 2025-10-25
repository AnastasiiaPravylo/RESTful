require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/database');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/api/books', bookRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'RESTful Books Service API',
    version: '1.0.0',
    endpoints: {
      books: {
        getAll: 'GET /api/books',
        getById: 'GET /api/books/:id',
        create: 'POST /api/books',
        update: 'PUT /api/books/:id',
        delete: 'DELETE /api/books/:id',
        search: 'GET /api/books/search/query?query=...',
        byAuthor: 'GET /api/books/author/:author',
        byYear: 'GET /api/books/year/:year',
        statistics: 'GET /api/books/statistics/all',
        updateRating: 'PATCH /api/books/:id/rating'
      }
    },
    documentation: 'Використовуйте Postman для тестування API. Імпортуйте postman_collection.json'
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Маршрут не знайдено'
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Внутрішня помилка сервера'
  });
});

app.listen(PORT, () => {
  console.log(`Сервер запущено на порту ${PORT}`);
  console.log(`Відкрийте http://localhost:${PORT} у браузері`);
});

module.exports = app;
