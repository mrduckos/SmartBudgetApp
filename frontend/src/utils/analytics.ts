/**
 * Calculates precentage change between
 * two values
 * 
 * @param current 
 * @param previous 
 * 
 * @returns null when previous value is 0
 * to avoid misleading Infinity values
 */

export function calculatePercentageChange(current: number, previous: number) {
if (previous === 0) {
    return null
}

return (((current - previous) / previous) * 100)
}

export function calculateSavingsRate(income: number, expenses: number) : number | null {
    if (income === 0) {
        return null
    }
    return ((income - expenses) / income) * 100
}