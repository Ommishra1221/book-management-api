function parseCSV(content) {
  const lines = content.split("\n");
  const errors = [];
  const validBooks = [];

  lines.forEach((line, index) => {
    if (index === 0) return; // skip header

    const [title, author, year] = line.split(",");

    if (!title || !author || !year || isNaN(Number(year))) {
      errors.push({
        row: index + 1,
        line: line.trim()
      });
    } else {
      validBooks.push({
        title: title.trim(),
        author: author.trim(),
        publishedYear: Number(year)
      });
    }
  });

  return { validBooks, errors };
}

module.exports = parseCSV;
