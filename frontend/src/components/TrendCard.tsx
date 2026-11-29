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
    return (
        <section className="trend-card">
            <h2>6 Month Overview</h2>

            <div className="trend-header">
                <span>Month</span>
                <span>Income</span>
                <span>Expenses</span>
            </div>

            {data.map((month) => (
                <div 
                    className="trend-row"
                    key={month.month}
                >
                    <span>{month.month}</span>

                    <strong className="income">
                        {month.income.toFixed(2)} €
                    </strong>

                    <strong className="expense">
                        {month.expenses.toFixed(2)}
                    </strong>
                </div>
            ))}
        </section>
    )
}