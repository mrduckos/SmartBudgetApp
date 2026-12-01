import { Router } from "express";
import { pool } from "../db/database.js";

const router = Router();

router.get("/:month", async (req, res) => {
    try {
        const { month } = req.params

        const result = await pool.query(
            `
            SELECT * FROM category_budgets
            WHERE month = $1
            ORDER BY category
            `,
            [month]
        )

        res.json(result.rows)
        
    } catch (error) {
        console.error(error)

        res.status(500).json({
            message: "Failed to fetch category budgets"
        })
    }
})

router.put("/:month/:category", async (req, res) => {
    try {
        const {month, category } = req.params

        const { amount } = req.body

        if (typeof amount !== "number" || amount < 0) {
            return res.status(400).json({
                message: "Category budget must be a positive number"
            })
        }

        const result = await pool.query(
            `
            INSERT INTO category_budgets (month, category, amount)
            VALUES ($1, $2, $3)
            
            ON CONFLICT (month, category)
            DO UPDATE SET amount = EXCLUDED.amount

            RETURNING *
            `,
            [month, category, amount]
        )

        res.json(result.rows[0])

    } catch (error) {
        console.error(error)

        res.status(500).json({
            message: "Failed to save category budget"
        })
    }
})

export default router;