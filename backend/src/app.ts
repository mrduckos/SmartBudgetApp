import "dotenv/config";

import connectPgSimple from "connect-pg-simple";
import { pool } from "./db/database.js";

import express from "express";
import cors from "cors";
import session from "express-session";

import transactionsRouter from "./routes/transactions.js";
import budgetsRouter from "./routes/budgets.js";
import categoryBudgetsRouter from "./routes/categoryBudgets.js";
import authRouter from "./routes/auth.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

const PgSession = connectPgSimple(session);

const sessionStore = new PgSession({
  pool,
  tableName: "user_sessions",
  createTableIfMissing: true,
});

const sessionSecret = process.env.SESSION_SECRET;

if (!sessionSecret) {
  throw new Error("SESSION_SECRET is required");
}

app.use(
  session({
    name: "smartbudget.sid",

    store: sessionStore,

    secret: sessionSecret,

    resave: false,
    saveUninitialized: false,

    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60,
    },
  }),
);

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
  });
});

app.use("/api/transactions", transactionsRouter);
app.use("/api/budgets", budgetsRouter);
app.use("/api/category-budgets", categoryBudgetsRouter);
app.use("/api/auth", authRouter);

export default app;
