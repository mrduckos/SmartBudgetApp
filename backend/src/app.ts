import express from "express";
import cors from "cors";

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
