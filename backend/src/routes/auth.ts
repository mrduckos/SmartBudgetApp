import { Router } from "express";
import * as argon2 from "argon2";
import { pool } from "../db/database.js";

const router = Router();

router.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body ?? {};

    // validate input types
    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }
    const normalizedEmail = email.trim().toLowerCase();

    // Email validation
    if (
      normalizedEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)
    ) {
      return res.status(400).json({
        message: "Invalid email address",
      });
    }

    // Password validation
    if (password.length < 12 || Buffer.byteLength(password, "utf-8") > 1024) {
      return res.status(400).json({
        message: "password must be 12-1024 bytes long",
      });
    }

    // Password hashing
    const passwordHash = await argon2.hash(password, {
      type: argon2.argon2id,
      memoryCost: 19456,
      timeCost: 2,
      parallelism: 1,
    });

    // Save user to the database (PostgreSQL)
    const result = await pool.query(
      ` 
                INSERT INTO users (email, password_hash) VALUES ($1, $2)
                RETURNING id, email, created_at
            `,
      [normalizedEmail, passwordHash],
    );

    return res.status(201).json({
      message: "User registered succesfully",
      user: result.rows[0],
    });
  } catch (error: unknown) {
    // PostgreSQL unique constraint violation
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "23505"
    ) {
      return res.status(409).json({
        message: "Email already registered",
      });
    }
  }
});

export default router;