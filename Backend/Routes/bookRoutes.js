import express from "express";
import { getallbook } from "../Controllers/library/getBook.js";
import { getbook } from "../Controllers/library/getbookbyid.js";
import { updatebook } from "../Controllers/library/updateBook.js";
import { createBook } from "../Controllers/library/createBook.js";
import { deleteBook } from "../Controllers/library/deleteBook.js";
import auth from "../Middleware/auth.js";

const bookRoutes = express.Router();

bookRoutes.get("/getbook",auth(["user","owner"]),getallbook);
bookRoutes.get("/books/:id",auth(["user","owner"]),getbook);
bookRoutes.put("/updatebook/:id",auth(["owner"]),updatebook);
bookRoutes.post("/addbook",auth(["owner"]),createBook);
bookRoutes.delete("/deletebook/:id",auth(["owner"]),deleteBook);

export default bookRoutes;