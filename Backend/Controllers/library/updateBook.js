import db from "../../Config/db.js";

export const updatebook = (req, res) => {
  const { id } = req.params;
  const { title, author, category } = req.body;

  const sql = `
    UPDATE books 
    SET title=?, author=?, category=? 
    WHERE id=?
  `;

  db.query(sql, [title, author, category, id], (err, result) => {
    if (err) {
      console.log("Update Error:", err);
      return res.status(500).json(err);
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ msg: "Book not found" });
    }

    res.json({ msg: "Book Updated Successfully" });
  });
  console.log("REQ BODY =", req.body);
  console.log("ID =", req.params.id);

};
