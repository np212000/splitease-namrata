
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import GroupSetup from "./components/GroupSetup";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

import { apiRequest } from "./utils/api";
import "./App.css";

function App() {
  const [groupName, setGroupName] = useState("Goa Adventure 2026");
  const [members, setMembers] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load saved people and expenses from MongoDB.
  useEffect(() => {
    let isMounted = true;

    async function loadAppData() {
      try {
        setLoading(true);
        setError("");

        const [peopleResult, expensesResult] = await Promise.all([
          apiRequest("/api/people"),
          apiRequest("/api/expenses"),
        ]);

        if (isMounted) {
          setMembers(peopleResult.data || []);
          setExpenses(expensesResult.data || []);
        }
      } catch (error) {
        if (isMounted) {
          setError(
            error.message ||
              "Unable to connect to the server. Please try again."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadAppData();

    return () => {
      isMounted = false;
    };
  }, []);

  // Add a person through the backend.
  async function handleAddMember(name) {
    const result = await apiRequest("/api/people", {
      method: "POST",
      body: JSON.stringify({ name }),
    });

    setMembers((previousMembers) => [
      ...previousMembers,
      result.data,
    ]);
  }

  // Add an expense through the backend.
  async function handleAddExpense(expense) {
    const result = await apiRequest("/api/expenses", {
      method: "POST",
      body: JSON.stringify(expense),
    });

    setExpenses((previousExpenses) => [
      result.data,
      ...previousExpenses,
    ]);
  }

  // Delete an expense through the backend.
  async function handleDeleteExpense(expenseId) {
    await apiRequest(`/api/expenses/${expenseId}`, {
      method: "DELETE",
    });

    setExpenses((previousExpenses) =>
      previousExpenses.filter(
        (expense) => expense._id !== expenseId
      )
    );
  }

  return (
    <div className="app-wrapper">
      <Navbar />

      <main className="container main-container">
        <section className="hero-section">
          <div className="hero-content">
            <span className="hero-label">
              <i className="bi bi-compass me-2"></i>
              YOUR TRIP. YOUR CREW. YOUR EXPENSES.
            </span>

            <h1>
              Trips are better
              <span> together.</span>
            </h1>

            <p>
              Every journey creates memories. Split the expenses,
              not the fun.
            </p>
          </div>

          <div className="hero-decoration">
            <i className="bi bi-airplane-engines"></i>
          </div>
        </section>

        {loading && (
          <div className="alert alert-info" role="status">
            <span
              className="spinner-border spinner-border-sm me-2"
              aria-hidden="true"
            ></span>
            Loading your saved group and expenses...
          </div>
        )}

        {error && (
          <div className="alert alert-danger" role="alert">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
            <p className="mb-0 mt-1">
              Make sure your backend server is running on port 5000.
            </p>
          </div>
        )}

        <div className="row g-4">
          <div className="col-lg-5">
            <GroupSetup
              groupName={groupName}
              setGroupName={setGroupName}
              members={members}
              onAddMember={handleAddMember}
            />
          </div>

          <div className="col-lg-7">
            <ExpenseForm
              members={members}
              onAddExpense={handleAddExpense}
            />

            <ExpenseList
              expenses={expenses}
              members={members}
              onDeleteExpense={handleDeleteExpense}
            />
          </div>
        </div>

        <footer className="app-footer">
          <div>
            <i className="bi bi-airplane-fill me-2"></i>
            SplitEasy
          </div>

          <p>Travel together. Spend smarter. Stay friends.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
