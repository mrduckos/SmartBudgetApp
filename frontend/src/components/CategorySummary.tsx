import type { CategoryBudget } from "../types/categoryBudgets"

type CategorySummaryProps = {
    categoryEntries: [string, number][]
    categoryBudgets: CategoryBudget[]
}

export default function CategorySummary ({
    categoryEntries,
    categoryBudgets,
} : CategorySummaryProps) {
   return (
    <section className="category-summary">
      <h2>Category Budgets</h2>

      <div className="category-list">
        {categoryEntries.map(([category, amount]) => {
          const budget = categoryBudgets.find(
            (item) => item.category === category
          );

          const budgetAmount = budget ? Number(budget.amount)
            : null;

          const usagePercentage =
            budgetAmount !== null &&
            budgetAmount > 0 ? (amount / budgetAmount) * 100 : null;

          return (
            <div
              className="category-row"
              key={category}
            >
              <div>
                <h3>{category}</h3>

                <p>
                  {amount.toFixed(2)} €

                  {budgetAmount !== null &&
                    ` / ${budgetAmount.toFixed(
                      2
                    )} €`}
                </p>
              </div>

              <div>
                {usagePercentage !== null ? (
                  <strong>
                    {usagePercentage.toFixed(1)} %
                  </strong>
                ) : (
                  <span>
                    No budget set
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}