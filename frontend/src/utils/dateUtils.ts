/**
 * @param month 
 * @returns the previous month in YYYY-MM format
 * 
 * handles year rollover automatically
 */

export function getPreviousMonth(month: string) {
const [year, monthNumber] = month.split("-").map(Number)

const date = new Date(year, monthNumber - 1, 1)

date.setMonth(date.getMonth() - 1)

return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
}
