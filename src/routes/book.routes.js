const express = require("express");
const multer = require("multer");
const BookController = require("../controllers/book.controller");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.get("/books", BookController.getAll);
router.get("/books/:id", BookController.getById);
router.post("/books", BookController.create);
router.put("/books/:id", BookController.update);
router.delete("/books/:id", BookController.delete);

router.post(
  "/books/import",
  upload.single("file"),
  BookController.importCSV
);

module.exports = router;
