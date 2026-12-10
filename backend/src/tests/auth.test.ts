import { describe, it, expect, beforeAll, afterAll } from "vitest";

import request from "supertest";
import app from "../app.js";
import { pool } from "../db/database.js";

beforeAll(async () => {
  const result = await pool.query("SELECT current_database()");

  const databaseName = result.rows[0].current_database;

  if (databaseName !== "smartbudget_test") {
    throw new Error("Auth tests must use smartbudget_test database");
  }
});

describe("POST /api/auth/register", () => {
  const createdEmails: string[] = [];

  const testEmail = `test-${crypto.randomUUID()}@example.com`;

  createdEmails.push(testEmail);

  // Tests here
  it("registers a valid user", async () => {
    const response = await request(app).post("/api/auth/register").send({
      email: testEmail,
      password: "StrongTestPassword2026!",
    });

    expect(response.status).toBe(201);

    expect(response.body.user.email).toBe(testEmail);

    expect(response.body.user.id).toBeDefined();
  });

  it("does not expose password hash", async () => {
    const email = `secure-${crypto.randomUUID()}@example.com`;

    createdEmails.push(email);

    const response = await request(app).post("/api/auth/register").send({
      email,
      password: "StrongTestPassword2026!",
    });

    expect(response.status).toBe(201);

    expect(response.body.user).not.toHaveProperty("password_hash");

    expect(response.body.user).not.toHaveProperty("password");
  });

  it("rejects invalid email", async () => {
    const response = await request(app).post("/api/auth/register").send({
      email: "not-an-email",
      password: "StrongTestPassword2026!",
    });

    expect(response.status).toBe(400);
  });

  it("rejects short password", async () => {
    const response = await request(app).post("/api/auth/register").send({
      email: "short@example.com",
      password: "123",
    });

    expect(response.status).toBe(400);
  });

  it("rejects duplicate email", async () => {
    const email = `duplicate-${crypto.randomUUID()}@example.com`;

    createdEmails.push(email);

    const user = {
      email,
      password: "StrongTestPassword2026!",
    };

    const firstResponse = await request(app)
      .post("/api/auth/register")
      .send(user);

    expect(firstResponse.status).toBe(201);

    const secondResponse = await request(app)
      .post("/api/auth/register")
      .send(user);

    expect(secondResponse.status).toBe(409);
  });

  afterAll(async () => {
    if (createdEmails.length === 0) {
      return;
    }

    await pool.query(
    `
    DELETE FROM users
    WHERE email = ANY($1::text[])
    `,
      [createdEmails],
    );
  });
});
