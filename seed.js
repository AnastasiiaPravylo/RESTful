require('dotenv').config();
const mongoose = require('mongoose');
const Book = require('./models/Book');

const sampleBooks = [
  {
    title: "Гаррі Поттер і філософський камінь",
    author: "Дж.К. Роулінг",
    year: 1997,
    genre: "фентезі",
    pages: 223,
    rating: 4.9
  },
  {
    title: "Маленький принц",
    author: "Антуан де Сент-Екзюпері",
    year: 1942,
    genre: "повість",
    pages: 96,
    rating: 4.6
  },
  {
    title: "Аліса в країні чудес",
    author: "Льюїс Керрол",
    year: 1865,
    genre: "фентезі",
    pages: 96,
    rating: 4.8
  },
    {
    title: "Чарлі і шоколадна фабрика",
    author: "Роальд Дал",
    year: 1964,
    genre: "казкова повість",
    pages: 176,
    rating: 4.8
  },
    {
    title: "1984",
    author: "Джордж Орвелл",
    year: 1949,
    genre: "антиутопія",
    pages: 328,
    rating: 4.7
  },
  {
    title: "Убивство у «Східному експресі»",
    author: "Агата Крісті",
    year: 1934,
    genre: "детектив",
    pages: 256,
    rating: 4.9
  },
    {
    title: "Сяйво",
    author: "Стівен Кінг",
    year: 1977,
    genre: "психологічний трилер, жахи",
    pages: 447,
    rating: 4.8
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('Підключено до MongoDB');

    await Book.deleteMany({});
    console.log('Колекцію очищено');

    await Book.insertMany(sampleBooks);
    console.log(`Додано ${sampleBooks.length} книг до бази даних`);

    await mongoose.connection.close();
    console.log('З\'єднання закрито');
    process.exit(0);
  } catch (error) {
    console.error('Помилка:', error);
    process.exit(1);
  }
}

seedDatabase();
