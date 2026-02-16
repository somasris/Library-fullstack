import db from '../../Config/db.js';

export const updatebook = (req,res) => {
    const{id} = req.params;
    const{category, title}= req.body;
    
    const sql = "UPDATE lib_books SET category=? title=? WHERE id=?";

    db.query(sql, [category,title,id], (err,result) => {
        if(err) {
            console.error("Error in updating the books:", err);
            return res.status(500).send("Error in updating the books");
        }

        if(result.affectedRows === 0) {
            return res.status(404).send("Book not found");
        }

        res.status(200).send("Book successfully updated");
    });
};