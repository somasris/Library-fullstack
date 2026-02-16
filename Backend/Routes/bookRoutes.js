import express from "express";
import { getallbook } from "../Controllers/library/getBook.js";
import { getbook } from "../Controllers/library/getbookbyid.js";
import { updatebook } from "../Controllers/library/updateBook.js";
import { createBook } from "../Controllers/library/createBook.js";
import { deleteBook } from "../Controllers/library/deleteBook.js";

const bookRoutes = express.Router();

bookRoutes.get("/getbook",getallbook);
bookRoutes.get("/books/:id",getbook);
bookRoutes.put("/updatebook/:id",updatebook);
bookRoutes.post("/addbook",createBook);
bookRoutes.delete("/deletebook/:id",deleteBook);

export default bookRoutes;