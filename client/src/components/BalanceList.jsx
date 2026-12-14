
function ExpenseList({ expenses }) {
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);

  return (
    <section className="app-card expense-list-card">
      <div className="section-heading">
        <div className="section-icon list-icon">
          <i className="bi bi-receipt-cutoff"></i>
        </div>

        <div>
          <span className="section-number">03 — EXPENSE HISTORY</span>
          <h2>Recent expenses</h2>
          <p>Everything your group has spent so far.</p>
        </div>

        <span className="expense-count">
          {expenses.length} {expenses.length === 1 ? "item" : "items"}
        </span>
      </div>

      {expenses.length === 0 ? (
        <div className="empty-expenses">
          <div className="empty-icon">
            <i className="bi bi-receipt"></i>
          </div>

          <h5>No expenses yet</h5>

          <p>
            Your travel expenses will appear here once you add them.
          </p>
        </div>
      ) : (
        <div className="expense-items">
          {expenses.map((expense) => (
            <div className="expense-item" key={expense.id}>
              <div className="expense-item-icon">
                <i className="bi bi-bag-check"></i>
              </div>

              <div className="expense-details">
                <h6>{expense.description}</h6>
                <p>
                  <i className="bi bi-person-circle me-1"></i>
                  Paid by {expense.paidBy}
                </p>
              </div>

              <div className="expense-amount">
                {formatCurrency(expense.amount)}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default ExpenseList;
