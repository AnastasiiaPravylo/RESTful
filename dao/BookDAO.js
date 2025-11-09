const Book = require('../models/Book');

class BookDAO {
  async getAllBooks() {
    try {
      return await Book.find().sort({ createdAt: -1 });
    } catch (error) {
      throw new Error(`Помилка отримання книг: ${error.message}`);
    }
  }

  async getBookById(id) {
    try {
      const book = await Book.findById(id);
      if (!book) {
        throw new Error('Книгу не знайдено');
      }
      return book;
    } catch (error) {
      throw new Error(`Помилка отримання книги: ${error.message}`);
    }
  }

  async createBook(bookData) {
    try {
      const book = new Book(bookData);
      return await book.save();
    } catch (error) {
      throw new Error(`Помилка створення книги: ${error.message}`);
    }
  }

  async updateBook(id, bookData) {
    try {
      const book = await Book.findByIdAndUpdate(
        id,
        { ...bookData, updatedAt: Date.now() },
        { new: true, runValidators: true }
      );
      if (!book) {
        throw new Error('Книгу не знайдено');
      }
      return book;
    } catch (error) {
      throw new Error(`Помилка оновлення книги: ${error.message}`);
    }
  }

  async deleteBook(id) {
    try {
      const book = await Book.findByIdAndDelete(id);
      if (!book) {
        throw new Error('Книгу не знайдено');
      }
      return book;
    } catch (error) {
      throw new Error(`Помилка видалення книги: ${error.message}`);
    }
  }

  async searchBooks(query) {
    try {
      return await Book.find({
        $or: [
          { title: { $regex: query, $options: 'i' } },
          { author: { $regex: query, $options: 'i' } }
        ]
      }).sort({ createdAt: -1 });
    } catch (error) {
      throw new Error(`Помилка пошуку книг: ${error.message}`);
    }
  }

  async getBooksByAuthor(author) {
    try {
      return await Book.find({ 
        author: { $regex: author, $options: 'i' } 
      }).sort({ year: -1 });
    } catch (error) {
      throw new Error(`Помилка отримання книг автора: ${error.message}`);
    }
  }

  async getBooksByYear(year) {
    try {
      return await Book.find({ year: parseInt(year) }).sort({ title: 1 });
    } catch (error) {
      throw new Error(`Помилка отримання книг за роком: ${error.message}`);
    }
  }

  async updateBookRating(id, rating) {
    try {
      const book = await Book.findByIdAndUpdate(
        id,
        { rating: rating, updatedAt: Date.now() },
        { new: true, runValidators: true }
      );
      if (!book) {
        throw new Error('Книгу не знайдено');
      }
      return book;
    } catch (error) {
      throw new Error(`Помилка оновлення рейтингу: ${error.message}`);
    }
  }

  async getStatistics() {
    try {
      const totalBooks = await Book.countDocuments();
      const booksByAuthor = await Book.aggregate([
        {
          $group: {
            _id: '$author',
            count: { $sum: 1 },
            avgRating: { $avg: '$rating' }
          }
        },
        { $sort: { count: -1 } }
      ]);
      
      const booksByGenre = await Book.aggregate([
        {
          $group: {
            _id: '$genre',
            count: { $sum: 1 }
          }
        },
        { $sort: { count: -1 } }
      ]);

      const avgRating = await Book.aggregate([
        {
          $group: {
            _id: null,
            avgRating: { $avg: '$rating' }
          }
        }
      ]);

      return {
        totalBooks,
        booksByAuthor,
        booksByGenre,
        averageRating: avgRating[0]?.avgRating || 0
      };
    } catch (error) {
      throw new Error(`Помилка отримання статистики: ${error.message}`);
    }
  }

  async borrowBook(id, borrowerName) {
    try {
      const book = await Book.findById(id);
      if (!book) {
        throw new Error('Книгу не знайдено');
      }
      if (book.isBorrowed) {
        throw new Error('Книга вже позичена');
      }
      
      book.isBorrowed = true;
      book.borrowedBy = borrowerName;
      book.borrowedDate = new Date();
      book.updatedAt = Date.now();
      
      return await book.save();
    } catch (error) {
      throw new Error(`Помилка позичання книги: ${error.message}`);
    }
  }

  async returnBook(id) {
    try {
      const book = await Book.findById(id);
      if (!book) {
        throw new Error('Книгу не знайдено');
      }
      if (!book.isBorrowed) {
        throw new Error('Книга не була позичена');
      }
      
      book.isBorrowed = false;
      book.borrowedBy = null;
      book.borrowedDate = null;
      book.updatedAt = Date.now();
      
      return await book.save();
    } catch (error) {
      throw new Error(`Помилка повернення книги: ${error.message}`);
    }
  }
}

module.exports = new BookDAO();
