import { describe, expect, it } from "vitest"
import { calculatePercentageChange, calculateSavingsRate } from "./analytics"

describe("calculatePercentageChange", () => {
    it("calculates an increase", () => {
        expect(calculatePercentageChange(120, 100)).toBe(20)
    })
    it("calculates a decrease", () => {
        expect(calculatePercentageChange(80, 100)).toBe(-20)
    })
    it("returns null when previous value is zero", () => {
        expect(calculatePercentageChange(100, 0)).toBeNull()
    })
})

describe("calculateSavingsRate", () => {
    it("calculates savings rate", () => {
        expect(calculateSavingsRate(1000, 500)).toBe(50)
    })
    it("supports negative savings rate", () => {
        expect(calculateSavingsRate(1000, 1200)).toBe(-20)
    }) 
    it("returns null when income is zero", () => {
        expect(calculateSavingsRate(0, 100)).toBeNull()
    })  
})