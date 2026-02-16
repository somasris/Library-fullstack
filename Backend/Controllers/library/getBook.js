import db from '../../Config/db.js';

export const getallbook = (req,res) => {
    const sql = "SELECT*FROM lib_books";
    db.query(sql,(err,result) => {
        if(err){
            console.error("Error in fetching all book:",err);
            res.status(500).send("Error in fetching");
        }else{
            res.status(200).json(result);
        }
    });
};