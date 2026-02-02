const books = require("../data/book.store");
const { v4: uuid } = require("uuid");

class BookService {
  static getAll() {
    return books;
  }

  static getById(id) {
    const book = books.find(b => b.id === id);
    if (!book) throw new Error("Book not found");
    return book;
  }

  static create(data) {
    const newBook = {
      id: uuid(),
      title: data.title,
      author: data.author,
      publishedYear: data.publishedYear
    };
    books.push(newBook);
    return newBook;
  }

  static update(id, data) {
    const book = this.getById(id);
    Object.assign(book, data);
    return book;
  }

  static delete(id) {
    const index = books.findIndex(b => b.id === id);
    if (index === -1) throw new Error("Book not found");
    books.splice(index, 1);
  }
}

module.exports = BookService;
