import jwt from "jsonwebtoken";

const auth = (roles = []) => {
  return (req, res, next) => {

    // ✅ DEBUG: Check header
    console.log("AUTH HEADER =", req.headers.authorization);

    const header = req.headers.authorization;

    if (!header) {
      console.log("❌ No token received from frontend");
      return res.status(401).json({ message: "No token provided" });
    }

    const token = header.split(" ")[1];

    console.log("TOKEN =", token);

    try {
      const decoded = jwt.verify(token, "SECRET_KEY"); // same key used in login

      console.log("DECODED USER =", decoded);

      req.user = decoded;

      // ROLE CHECK
      if (roles.length && !roles.includes(decoded.role)) {
        console.log("❌ Role Forbidden:", decoded.role);
        return res.status(403).json({ message: "Forbidden" });
      }

      next();

    } catch (err) {
      console.log("JWT ERROR =", err.message);
      return res.status(401).json({ message: "Invalid token" });
    }
  };
};

export default auth;
