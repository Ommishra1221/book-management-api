const express = require("express");
const morgan = require("morgan");
const bookRoutes = require("./routes/book.routes");
const errorHandler = require("./middlewares/error.middleware");

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.use(bookRoutes);
app.use(errorHandler);

module.exports = app;
