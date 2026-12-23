
import { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

function SettleUp({ groupId }) {
  const [settlement, setSettlement] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadSettlements() {
      setLoading(true);
      setError("");

      try {
        const result = await apiRequest(
          `/api/groups/${groupId}/settlements`
        );

        if (active) {
          setSettlement(result.data);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadSettlements();

    return () => {
      active = false;
    };
  }, [groupId]);

  if (loading) {
    return (
      <div className="app-card mt-4 text-center py-5">
        <div className="spinner-border text-primary mb-3"></div>
        <p className="text-muted mb-0">
          Calculating settlements...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger mt-4" role="alert">
        {error}
      </div>
    );
  }

  if (!settlement) {
    return null;
  }

  const { total, share, balances, payments } = settlement;

  return (
    <section className="mt-4">
      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <div className="app-card h-100">
            <p className="text-muted mb-1">Total Group Expenses</p>
            <h3 className="fw-bold mb-0">
              ₹{Number(total).toFixed(2)}
            </h3>
          </div>
        </div>

        <div className="col-md-6">
          <div className="app-card h-100">
            <p className="text-muted mb-1">Equal Share Per Person</p>
            <h3 className="fw-bold mb-0">
              ₹{Number(share).toFixed(2)}
            </h3>
          </div>
        </div>
      </div>

      <div className="app-card mb-4">
        <h4 className="mb-3">
          <i className="bi bi-wallet2 me-2"></i>
          Member Balances
        </h4>

        {balances.length === 0 ? (
          <p className="text-muted mb-0">
            No member balances available.
          </p>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th>Member</th>
                  <th>Paid</th>
                  <th>Share</th>
                  <th>Balance</th>
                </tr>
              </thead>

              <tbody>
                {balances.map((item) => (
                  <tr key={item.member}>
                    <td className="fw-semibold">
                      {item.member}
                    </td>

                    <td>₹{Number(item.paid).toFixed(2)}</td>

                    <td>₹{Number(item.share).toFixed(2)}</td>

                    <td
                      className={
                        item.balance > 0
                          ? "text-success fw-bold"
                          : item.balance < 0
                          ? "text-danger fw-bold"
                          : "fw-bold"
                      }
                    >
                      {item.balance > 0 ? "+" : ""}
                      ₹{Number(item.balance).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="app-card">
        <h4 className="mb-3">
          <i className="bi bi-arrow-left-right me-2"></i>
          Who Pays Whom?
        </h4>

        {payments.length === 0 ? (
          <div className="text-center py-4">
            <i className="bi bi-check-circle-fill text-success fs-1"></i>
            <h4 className="mt-3">All settled!</h4>
            <p className="text-muted mb-0">
              Everyone has paid their fair share. No payments needed.
            </p>
          </div>
        ) : (
          <div className="d-flex flex-column gap-3">
            {payments.map((payment, index) => (
              <div
                key={`${payment.from}-${payment.to}-${index}`}
                className="border rounded-3 p-3"
              >
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                  <div>
                    <span className="fw-semibold">
                      {payment.from}
                    </span>

                    <span className="text-muted mx-2">
                      pays
                    </span>

                    <span className="fw-semibold">
                      {payment.to}
                    </span>
                  </div>

                  <span className="badge bg-success fs-6">
                    ₹{Number(payment.amount).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default SettleUp;
