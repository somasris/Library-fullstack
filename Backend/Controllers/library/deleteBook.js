import db from '../../Config/db.js';

export const deleteBook = (req,res) => {
    const {id} = req.params;
    const sql= "DELETE FROM lib_books WHERE id=?";
    db.query(sql, [id], (err,result) => {
        if(err){
            console.error("Error in deleting the book");
            res.status(500).send("Error in deleting the book");
        } else{
            res.status(200).send("Book is successfully deleted");
        }
    });
};