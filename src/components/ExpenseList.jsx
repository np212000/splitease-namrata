
function ExpenseList({ expenses, members, onDeleteExpense }) {
  // Convert rupees into integer paise to avoid floating-point errors.
  const toPaise = (amount) =>
    Math.round((Number(amount) + Number.EPSILON) * 100);

  // Format paise into Indian Rupees.
  const formatCurrency = (paise) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(paise / 100);

  // Calculate total spending in paise.
  const totalPaise = expenses.reduce(
    (total, expense) => total + toPaise(expense.amount),
    0
  );

  // Calculate the average equal share.
  const equalShare =
    members.length > 0 ? totalPaise / members.length : 0;

  // Calculate individual member balances.
  const memberBalances = members.map((member, index) => {
    const amountPaid = expenses
      .filter((expense) => expense.paidBy === member)
      .reduce(
        (total, expense) => total + toPaise(expense.amount),
        0
      );

    // Distribute any leftover paise fairly between members.
    const baseShare = members.length > 0
      ? Math.floor(totalPaise / members.length)
      : 0;

    const remainingPaise = members.length > 0
      ? totalPaise % members.length
      : 0;

    const memberShare =
      baseShare + (index < remainingPaise ? 1 : 0);

    const balance = amountPaid - memberShare;

    return {
      name: member,
      amountPaid,
      memberShare,
      balance,
    };
  });

  return (
    <>
      {/* TRIP EXPENSE SUMMARY */}
      <section className="app-card expense-list-card mb-4">
        <div className="section-heading">
          <div className="section-icon list-icon">
            <i className="bi bi-calculator"></i>
          </div>

          <div>
            <span className="section-number">
              03 — TRIP SUMMARY
            </span>
            <h2>Expense overview</h2>
            <p>Here's how your group spending looks.</p>
          </div>
        </div>

        <div className="row g-3">
          <div className="col-md-6">
            <div className="bg-light rounded-4 p-3 h-100">
              <div className="d-flex align-items-center gap-2 mb-2">
                <i className="bi bi-wallet2 fs-5"></i>
                <span className="text-muted">Total Spent</span>
              </div>

              <h3 className="fw-bold mb-0">
                {formatCurrency(totalPaise)}
              </h3>

              <small className="text-muted">
                Money spent by the group
              </small>
            </div>
          </div>

          <div className="col-md-6">
            <div className="bg-light rounded-4 p-3 h-100">
              <div className="d-flex align-items-center gap-2 mb-2">
                <i className="bi bi-people fs-5"></i>
                <span className="text-muted">Equal Share</span>
              </div>

              <h3 className="fw-bold mb-0">
                {formatCurrency(equalShare)}
              </h3>

              <small className="text-muted">
                Average per person ({members.length} members)
              </small>
            </div>
          </div>

          <div className="col-md-6">
            <div className="bg-light rounded-4 p-3 h-100">
              <div className="d-flex align-items-center gap-2 mb-2">
                <i className="bi bi-receipt fs-5"></i>
                <span className="text-muted">Total Expenses</span>
              </div>

              <h3 className="fw-bold mb-0">
                {expenses.length}
              </h3>

              <small className="text-muted">
                Recorded transactions
              </small>
            </div>
          </div>

          <div className="col-md-6">
            <div className="bg-light rounded-4 p-3 h-100">
              <div className="d-flex align-items-center gap-2 mb-2">
                <i className="bi bi-person-hearts fs-5"></i>
                <span className="text-muted">Group Members</span>
              </div>

              <h3 className="fw-bold mb-0">
                {members.length}
              </h3>

              <small className="text-muted">
                People sharing the trip
              </small>
            </div>
          </div>
        </div>
      </section>

      {/* MEMBER BALANCE SUMMARY */}
      <section className="app-card expense-list-card mb-4">
        <div className="section-heading">
          <div className="section-icon list-icon">
            <i className="bi bi-cash-coin"></i>
          </div>

          <div>
            <span className="section-number">
              04 — SETTLEMENT SUMMARY
            </span>
            <h2>Member balances</h2>
            <p>See who owes money and who should receive it.</p>
          </div>
        </div>

        {members.length === 0 ? (
          <div className="empty-expenses">
            <h5>No group members yet</h5>
            <p>Add members to calculate their balances.</p>
          </div>
        ) : (
          <div className="expense-items">
            {memberBalances.map((member) => (
              <div className="expense-item" key={member.name}>
                <div className="expense-item-icon">
                  <i className="bi bi-person-circle"></i>
                </div>

                <div className="expense-details">
                  <h6>{member.name}</h6>

                  <p className="mb-1">
                    Paid: {formatCurrency(member.amountPaid)}
                  </p>

                  <small className="text-muted">
                    Share: {formatCurrency(member.memberShare)}
                  </small>
                </div>

                <div className="text-end">
                  <div
                    className={
                      member.balance > 0
                        ? "text-success fw-bold"
                        : member.balance < 0
                          ? "text-danger fw-bold"
                          : "text-muted fw-bold"
                    }
                  >
                    {member.balance > 0
                      ? `+${formatCurrency(member.balance)}`
                      : formatCurrency(Math.abs(member.balance))}
                  </div>

                  <small
                    className={
                      member.balance > 0
                        ? "text-success"
                        : member.balance < 0
                          ? "text-danger"
                          : "text-muted"
                    }
                  >
                    {member.balance > 0
                      ? "Gets back"
                      : member.balance < 0
                        ? "Owes"
                        : "Settled"}
                  </small>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* EXPENSE HISTORY */}
      <section className="app-card expense-list-card">
        <div className="section-heading">
          <div className="section-icon list-icon">
            <i className="bi bi-receipt-cutoff"></i>
          </div>

          <div>
            <span className="section-number">
              05 — EXPENSE HISTORY
            </span>
            <h2>Recent expenses</h2>
            <p>Everything your group has spent so far.</p>
          </div>

          <span className="expense-count">
            {expenses.length}{" "}
            {expenses.length === 1 ? "item" : "items"}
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
                  {formatCurrency(toPaise(expense.amount))}
                </div>

                <button
                  type="button"
                  className="btn btn-outline-danger btn-sm ms-2"
                  onClick={() => onDeleteExpense(expense.id)}
                  aria-label={`Delete ${expense.description}`}
                  title="Delete expense"
                >
                  <i className="bi bi-trash3"></i>
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default ExpenseList;
