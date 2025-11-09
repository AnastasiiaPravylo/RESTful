const bookDAO = require('../dao/BookDAO');

class BookController {
  async getAllBooks(req, res) {
    try {
      const books = await bookDAO.getAllBooks();
      res.json({
        success: true,
        count: books.length,
        data: books
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getBookById(req, res) {
    try {
      const book = await bookDAO.getBookById(req.params.id);
      res.json({
        success: true,
        data: book
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  async createBook(req, res) {
    try {
      const book = await bookDAO.createBook(req.body);
      res.status(201).json({
        success: true,
        message: 'Книгу успішно створено',
        data: book
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async updateBook(req, res) {
    try {
      const book = await bookDAO.updateBook(req.params.id, req.body);
      res.json({
        success: true,
        message: 'Книгу успішно оновлено',
        data: book
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async deleteBook(req, res) {
    try {
      await bookDAO.deleteBook(req.params.id);
      res.json({
        success: true,
        message: 'Книгу успішно видалено'
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  async searchBooks(req, res) {
    try {
      const { query } = req.query;
      if (!query) {
        return res.status(400).json({
          success: false,
          message: 'Параметр query є обов\'язковим'
        });
      }
      const books = await bookDAO.searchBooks(query);
      res.json({
        success: true,
        count: books.length,
        data: books
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getBooksByAuthor(req, res) {
    try {
      const books = await bookDAO.getBooksByAuthor(req.params.author);
      res.json({
        success: true,
        count: books.length,
        data: books
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getBooksByYear(req, res) {
    try {
      const books = await bookDAO.getBooksByYear(req.params.year);
      res.json({
        success: true,
        count: books.length,
        data: books
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async updateBookRating(req, res) {
    try {
      const { rating } = req.body;
      if (rating === undefined || rating < 0 || rating > 5) {
        return res.status(400).json({
          success: false,
          message: 'Рейтинг має бути числом від 0 до 5'
        });
      }
      const book = await bookDAO.updateBookRating(req.params.id, rating);
      res.json({
        success: true,
        message: 'Рейтинг успішно оновлено',
        data: book
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async getStatistics(req, res) {
    try {
      const stats = await bookDAO.getStatistics();
      res.json({
        success: true,
        data: stats
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async borrowBook(req, res) {
    try {
      const { borrowerName } = req.body;
      if (!borrowerName) {
        return res.status(400).json({
          success: false,
          message: 'Ім\'я позичальника є обов\'язковим'
        });
      }
      const book = await bookDAO.borrowBook(req.params.id, borrowerName);
      res.json({
        success: true,
        message: 'Книгу успішно позичено',
        data: book
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async returnBook(req, res) {
    try {
      const book = await bookDAO.returnBook(req.params.id);
      res.json({
        success: true,
        message: 'Книгу успішно повернено',
        data: book
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = new BookController();
