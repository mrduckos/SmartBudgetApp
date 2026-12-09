import { Pool } from "pg";

const databaseName =
  process.env.DB_NAME ??
  (process.env.NODE_ENV === "test"
    ? "smartbudget_test"
    : "smartbudget");

export const pool = new Pool({
  user: "postgres",
  database: databaseName,
});