import express from "express";
import jwt from "jsonwebtoken";

const router = express.Router();

const users = [
  { id: 1, username: "user", password: "123", role: "user" },
  { id: 2, username: "owner", password: "123", role: "owner" }
];

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    "SECRET_KEY",
    { expiresIn: "1d" }
  );

  res.json({
    token,
    role: user.role,
  });
});

export default router;