const BookService = require("../services/book.service");
const fs = require("fs");
const parseCSV = require("../utils/csvParser");

class BookController {
  static getAll(req, res) {
    res.json(BookService.getAll());
  }

  static getById(req, res, next) {
    try {
      res.json(BookService.getById(req.params.id));
    } catch (err) {
      next(err);
    }
  }

  static create(req, res) {
    const { title, author, publishedYear } = req.body;
    const book = BookService.create({ title, author, publishedYear });
    res.status(201).json(book);
  }

  static update(req, res, next) {
    try {
      res.json(BookService.update(req.params.id, req.body));
    } catch (err) {
      next(err);
    }
  }

  static delete(req, res, next) {
    try {
      BookService.delete(req.params.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }

  static importCSV(req, res) {
    const file = req.file;
    const content = fs.readFileSync(file.path, "utf-8");

    const { validBooks, errors } = parseCSV(content);

    validBooks.forEach(book => BookService.create(book));

    res.json({
      booksAdded: validBooks.length,
      errors
    });
  }
}

module.exports = BookController;
