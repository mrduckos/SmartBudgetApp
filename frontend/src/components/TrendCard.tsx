type TrendMonth = {
    month: string,
    income: number,
    expenses: number,
}

type TrendCardProps = {
    data: TrendMonth[]
} 

export default function TrendCard ({
    data,
}: TrendCardProps) {

    const maxValue = Math.max(
        ...data.flatMap((month) => [
            month.income,
            month.expenses,
        ]),
        1
    )

    return (
  <section className="trend-card">
    <h2>6 Month Overview</h2>

    {data.map((month) => {

      const incomeWidth =
        (month.income / maxValue) * 100;

      const expenseWidth =
        (month.expenses / maxValue) * 100;

      const currentMonthLabel =
        data[data.length - 1].month;  

      const isCurrentMonth = 
        month.month === currentMonthLabel

      return (
        <div
          className={`trend-month ${isCurrentMonth ? "current-month" : ""}`}
          key={month.month}
        >
          <h3>{month.month}</h3>

          <div className="trend-line">
            <span className="trend-label">
              Income
            </span>

            <div className="trend-track">
              <div
                className="trend-bar trend-income"
                style={{
                  width: `${incomeWidth}%`
                }}
              />
            </div>

            <strong className="income">
              {month.income.toFixed(2)} €
            </strong>
          </div>

          <div className="trend-line">
            <span className="trend-label">
              Expenses
            </span>

            <div className="trend-track">
              <div
                className="trend-bar trend-expense"
                style={{
                  width: `${expenseWidth}%`
                }}
              />
            </div>

            <strong className="expense">
              {month.expenses.toFixed(2)} €
            </strong>
          </div>

        </div>
      );
    })}
  </section>
);
}