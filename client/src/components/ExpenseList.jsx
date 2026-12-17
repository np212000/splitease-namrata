
function ExpenseList({ members = [], expenses = [], onDeleteExpense }) {
  // Remove invalid entries so one bad API response cannot crash the page.
  const safeExpenses = Array.isArray(expenses)
    ? expenses.filter((expense) => expense && typeof expense === "object")
    : [];

  const safeMembers = Array.isArray(members) ? members : [];

  const totalExpenses = safeExpenses.reduce(
    (total, expense) => total + Number(expense.amount || 0),
    0
  );

  const equalShare =
    safeMembers.length > 0 ? totalExpenses / safeMembers.length : 0;

  const balances = safeMembers.map((member) => {
    const paid = safeExpenses
      .filter((expense) => expense.paidBy === member)
      .reduce((total, expense) => total + Number(expense.amount || 0), 0);

    return {
      name: member,
      paid,
      balance: paid - equalShare,
    };
  });

  function formatCurrency(value) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);
  }

  return (
    <section className="mt-4">
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="summary-card">
            <p>Total Expenses</p>
            <h4>{formatCurrency(totalExpenses)}</h4>
          </div>
        </div>

        <div className="col-md-4">
          <div className="summary-card">
            <p>Members</p>
            <h4>{safeMembers.length}</h4>
          </div>
        </div>

        <div className="col-md-4">
          <div className="summary-card">
            <p>Equal Share Per Person</p>
            <h4>{formatCurrency(equalShare)}</h4>
          </div>
        </div>
      </div>

      <div className="app-card mb-4">
        <h4 className="section-heading">
          <i className="bi bi-wallet2 section-icon list-icon"></i>
          Member Balances
        </h4>

        {balances.length === 0 ? (
          <p className="text-muted">No members found.</p>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Member</th>
                  <th>Total Paid</th>
                  <th>Balance</th>
                </tr>
              </thead>

              <tbody>
                {balances.map((member) => (
                  <tr key={member.name}>
                    <td>{member.name}</td>
                    <td>{formatCurrency(member.paid)}</td>
                    <td
                      className={
                        member.balance >= 0
                          ? "text-success fw-semibold"
                          : "text-danger fw-semibold"
                      }
                    >
                      {member.balance >= 0 ? "+" : ""}
                      {formatCurrency(member.balance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <small className="text-muted">
          Positive balance means the member paid more than their equal share.
          Negative balance means they paid less.
        </small>
      </div>

      <div className="app-card expense-list-card">
        <h4 className="section-heading">
          <i className="bi bi-receipt-cutoff section-icon list-icon"></i>
          Expense History
        </h4>

        {safeExpenses.length === 0 ? (
          <p className="text-muted">
            No expenses added yet. Add your first expense above!
          </p>
        ) : (
          <div className="expense-items">
            {safeExpenses.map((expense) => (
              <div className="expense-item" key={expense._id}>
                <div className="expense-details">
                  <h6>{expense.description}</h6>
                  <small className="text-muted">
                    Paid by {expense.paidBy || "Unknown"}
                    {expense.createdAt && (
                      <> • {new Date(expense.createdAt).toLocaleDateString("en-IN")}</>
                    )}
                  </small>
                </div>

                <div className="d-flex align-items-center gap-3">
                  <strong className="expense-amount">
                    {formatCurrency(Number(expense.amount || 0))}
                  </strong>

                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => onDeleteExpense(expense._id)}
                    title="Delete expense"
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default ExpenseList;
