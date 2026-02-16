import db from '../../Config/db.js';

export const createBook = (req,res) => {
    const {category,title} = req.body;
    const sql= "INSERT INTO lib_books (category,title) VALUES (?,?)";
     db.query(sql, [category,title], (err,result) => {
        if(err){
            console.error("Error in inserting books:",err);
            res.status(500).send("Error in inserting books");
        } else{
            res.status(200).send("Books added successfully");
        }
     });
};