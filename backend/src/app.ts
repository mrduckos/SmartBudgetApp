import "dotenv/config";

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

const sessionSecret = process.env.SESSION_SECRET;

if (!sessionSecret) {
  throw new Error("SESSION_SECRET is required");
}

app.use(
  session({
    name: "smartbudget.sid",

    secret: sessionSecret,

    resave: false,

    saveUninitialized: false,

    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60,
    },
  })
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
