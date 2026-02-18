import db from "../../Config/db.js";
export const createBook = (req, res) => {
  const { title, author, category, publication_year, isbn } = req.body;

  const sql = `
    INSERT INTO books (title, author, category, publication_year, isbn)
    VALUES (?, ?, ?, ?, ?)`;

  db.query(sql, [title, author, category, publication_year, isbn], (err, result) => {
    if (err) {
      console.log("Insert Error:", err);
      return res.status(500).json(err);
    }

    res.json("Book added successfully");
  });
};
