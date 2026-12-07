import type { CategoryBudget } from "../types/categoryBudgets";
import { useState } from "react";

type CategorySummaryProps = {
  categoryEntries: [string, number][];
  categoryBudgets: CategoryBudget[];
  
  saveCategoryBudget: (
    category: string,
    amount: number
  ) => Promise<void>
};

export default function CategorySummary({
  categoryEntries,
  categoryBudgets,
  saveCategoryBudget,
}: CategorySummaryProps) {

  const [budgetInputs, setBudgetInputs] = useState<Record<string, number>>({})
  const [savingCategory, setSavingCategory] = useState <string | null>(null)
  const [savedCategory, setSavedCategory] = useState <string | null>(null)

  async function handleSave (category: string, amount: number) {
    
    setSavingCategory(category)
    setSavedCategory(null)
    
    try {
      await saveCategoryBudget(category, amount)

      setBudgetInputs((current) => {
        const updated = {...current}
        delete updated[category]
        return updated
      })

      setSavedCategory(category)
    } catch (error) {
      console.error("Failed to save category budget", error)
    } finally {
      setSavingCategory(null)
    }
  }

  return (
    <section className="category-summary">
      <h2>Category Budgets</h2>

      <div className="category-list">
        {categoryEntries.map(([category, amount]) => {
          const budget = categoryBudgets.find(
            (item) => item.category === category,
          );

          const budgetAmount = budget ? Number(budget.amount) : null;

          const currentValue = budgetInputs[category] ?? budgetAmount ?? 0

          const hasUnsavedChanges = 
            budgetAmount === null
              ? budgetInputs[category] !== undefined
              : currentValue !== budgetAmount

          const usagePercentage =
            budgetAmount !== null && budgetAmount > 0
              ? (amount / budgetAmount) * 100
              : null;

          const budgetStatus =
            usagePercentage === null
              ? null
              : usagePercentage >= 100
                ? "danger"
                : usagePercentage >= 70
                  ? "warning"
                  : "safe";
          

          return (
            <div className="category-row" key={category}>
              <div className="category-content">
                <div className="category-header">
                  <h3>{category}</h3>

                  {usagePercentage !== null ? (
                    <strong className={budgetStatus ?? ""}>
                      {usagePercentage.toFixed(1)}%
                    </strong>
                  ) : (
                    <span className="no-budget">No budget set</span>
                  )}
                </div>

                <p>
                  {amount.toFixed(2)} €
                  {budgetAmount !== null && ` / ${budgetAmount.toFixed(2)} €`}
                </p>

                {usagePercentage !== null && (
                  <div className="category-progress">
                    <div
                      className={`category-progress-bar ${budgetStatus}`}
                      style={{
                        width: `${Math.min(usagePercentage, 100)}%`,
                      }}
                    />
                  </div>
                )}

                <div className="category-budget-editor">
                  <input 
                    type="number"
                    min="0"
                    step="10"
                    value={currentValue}
                    onChange={(event) =>
                      setBudgetInputs((current) => ({
                        ...current,
                        [category]: Number(event.target.value
                          ),
                      }))
                    }
                  />

                  <button
                    type="button"
                    disabled={
                      savingCategory !== null || !hasUnsavedChanges
                    }
                    onClick={() =>
                      handleSave(category, currentValue)
                    }
                  >
                    {savingCategory === category ? "Saving..." : "Save"}
                  </button>

                  {savingCategory === category ? (
                    <span className="budget-saving">
                      Saving...
                    </span>
                  ) : hasUnsavedChanges ? (
                    <span className="budget-unsaved">
                      Unsaved changes
                    </span>
                  ) : (
                    <span className="budget-saved">
                      ✓ Saved
                    </span>
                  )} 

                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
