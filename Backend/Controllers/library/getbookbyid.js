import db from '../../Config/db.js';

export const getbook =  (req,res) => {
    const {id} = req.params;
    const sql = "SELECT * FROM lib_books WHERE id=?";
    db.query(sql, [id], (err,result) => {
        if(err){
            console.error("Error in fetching the book",err);
            res.send(500).send("Error in fetching the book");
        } else {
            res.status(200).json(result);
        }
    });
};