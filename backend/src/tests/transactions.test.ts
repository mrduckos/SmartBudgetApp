process.env.DB_NAME = "smartbudget_test";

import { describe, it, expect } from "vitest";
import request from "supertest";

import app from "../app.js";
import { pool } from "../db/database.js";

describe("POST /api/transactions validation", () => {
  it("rejects empty description", async () => {
    const response = await request(app).post("/api/transactions").send({
      description: "",
      amount: 10,
      transactionDate: "2026-12-06",
      type: "expense",
      category: "Food",
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("description is required");
  });

  it("rejects negative amount", async () => {
    const response = await request(app).post("/api/transactions").send({
      description: "Coffee",
      amount: -5,
      transactionDate: "2026-12-06",
      type: "expense",
      category: "Food",
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("amount must be greater than 0");
  });

  it("rejects invalid transaction type", async () => {
    const response = await request(app).post("/api/transactions").send({
      description: "Coffee",
      amount: 5,
      transactionDate: "2026-12-06",
      type: "banana",
      category: "Food",
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "type must be either 'income' or 'expense'",
    );
  });

  it("rejects invalid expense category", async () => {
    const response = await request(app).post("/api/transactions").send({
      description: "Coffee",
      amount: 5,
      transactionDate: "2026-12-06",
      type: "expense",
      category: "Banana",
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Invalid expense category");
  });

  it("uses test database", async () => {
    const result = await pool.query("SELECT current_database()");

    console.log("DATABASE: " + result.rows[0].current_database);
  });

  it("creates a valid transaction", async () => {
    const response = await request(app).post("/api/transactions").send({
      description: "Test Transaction",
      amount: 50,
      transactionDate: "2026-12-08",
      type: "expense",
      category: "Food",
    });

    expect(response.status).toBe(201);

    expect(response.body.description).toBe("Test Transaction");

    expect(Number(response.body.amount)).toBe(50);

    expect(response.body.type).toBe("expense");

    expect(response.body.category).toBe("Food");
  });
});