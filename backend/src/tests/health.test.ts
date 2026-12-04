import { describe, it, expect } from "vitest"
import request from "supertest"

import app from "../app.js"

describe ("GET /api/health", () => {
    it ("returns status 200", async () => {
        const response = await request(app).get("/api/health")

        expect (response.status).toBe(200)
    })

    it ("returns JSON response", async () => {
        const response = await request(app).get("/api/health")

        expect (response.headers["content-type"]).toMatch(/json/)

        expect (response.body).toEqual({
            status: "ok",
        })
    })
})