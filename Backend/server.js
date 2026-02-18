import express from "express";
import cors from "cors";

import authRoutes from "./Routes/auth.js";
import bookRoutes from "./Routes/bookRoutes.js";

const app = express();

// ✅ Fix CORS to allow frontend port
app.use(cors({
  origin: "http://localhost:5173", // frontend port
  credentials: true, // if you plan to send cookies, optional
}));

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
