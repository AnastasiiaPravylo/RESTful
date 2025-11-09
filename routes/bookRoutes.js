const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

router.get('/search/query', bookController.searchBooks.bind(bookController));
router.get('/author/:author', bookController.getBooksByAuthor.bind(bookController));
router.get('/year/:year', bookController.getBooksByYear.bind(bookController));
router.get('/statistics/all', bookController.getStatistics.bind(bookController));
router.patch('/:id/rating', bookController.updateBookRating.bind(bookController));
router.post('/:id/borrow', bookController.borrowBook.bind(bookController));
router.post('/:id/return', bookController.returnBook.bind(bookController));

router.get('/', bookController.getAllBooks.bind(bookController));
router.get('/:id', bookController.getBookById.bind(bookController));
router.post('/', bookController.createBook.bind(bookController));
router.put('/:id', bookController.updateBook.bind(bookController));
router.delete('/:id', bookController.deleteBook.bind(bookController));

module.exports = router;
