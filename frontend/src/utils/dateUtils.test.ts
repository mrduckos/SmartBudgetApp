import { describe, expect, it } from "vitest"
import { getPreviousMonth } from "./dateUtils"

describe("getPreviousMonth", () => {
    it("returns the previous month", () => {
        expect(getPreviousMonth("2026-11")).toBe("2026-10")
    })
    it("handles year rollover", () => {
        expect(getPreviousMonth("2026-01")).toBe("2025-12")
    })
})

