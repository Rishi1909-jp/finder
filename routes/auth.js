import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";


const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;

router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ error: "Email already registered" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });

    const JWT_SECRET = process.env.JWT_SECRET; // <-- move here
    if (!JWT_SECRET) {
      throw new Error("JWT_SECRET is undefined");
    }
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: "2h" });
    res.status(201).json({ token, user: { id: user._id, name, email } });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ error: "Signup failed" });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  console.log("Login attempt:", email);

  try {
    const user = await User.findOne({ email });
    console.log("User:", user); // ✅ Add this here

    const JWT_SECRET = process.env.JWT_SECRET;
    console.log("JWT_SECRET:", JWT_SECRET); // ✅ Add this here
    console.log("JWT_SECRET value:", process.env.JWT_SECRET);
    console.log("JWT_SECRET in auth.js:", process.env.JWT_SECRET);

    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: "2h" });

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });


  } catch (err) {
    res.status(500).json({ error: "Login failed" });
  }
});


export default router;
