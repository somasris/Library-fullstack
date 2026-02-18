import express from "express";
import cors from "cors";

import authRoutes from "./Routes/auth.js";
import bookRoutes from "./Routes/bookRoutes.js";

const app = express();

app.use(cors({
  origin: "http://localhost:5000",
  credentials: true
}));

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});