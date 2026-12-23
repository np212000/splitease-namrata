
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import AuthPage from "./components/AuthPage";
import GroupDashboard from "./components/GroupDashboard";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import SettleUp from "./components/SettleUp";
import { apiRequest } from "./utils/api";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [loadingExpenses, setLoadingExpenses] = useState(false);
  const [activeSection, setActiveSection] = useState("expenses");
  const [error, setError] = useState("");

  // Check whether the user already has a valid login token.
  useEffect(() => {
    let active = true;

    async function checkLogin() {
      const token = localStorage.getItem("spliteasy_token");

      if (!token) {
        setCheckingAuth(false);
        return;
      }

      try {
        const result = await apiRequest("/api/auth/me");

        if (active) {
          setUser(result.user);
        }
      } catch {
        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setCheckingAuth(false);
        }
      }
    }

    function handleUnauthorized() {
      setUser(null);
      setSelectedGroup(null);
      setExpenses([]);
      setActiveSection("expenses");
    }

    window.addEventListener("spliteasy:unauthorized", handleUnauthorized);
    checkLogin();

    return () => {
      active = false;
      window.removeEventListener(
        "spliteasy:unauthorized",
        handleUnauthorized
      );
    };
  }, []);

  // Load the selected group's expenses.
  useEffect(() => {
    if (!selectedGroup) {
      setExpenses([]);
      return;
    }

    let active = true;

    async function loadExpenses() {
      setLoadingExpenses(true);
      setError("");

      try {
        const result = await apiRequest(
          `/api/groups/${selectedGroup._id}/expenses`
        );

        if (active) {
          setExpenses(result.data || []);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoadingExpenses(false);
        }
      }
    }

    loadExpenses();

    return () => {
      active = false;
    };
  }, [selectedGroup]);

  function handleAuthSuccess(token, loggedInUser) {
    localStorage.setItem("spliteasy_token", token);
    setUser(loggedInUser);
    setSelectedGroup(null);
    setExpenses([]);
    setActiveSection("expenses");
  }

  function handleLogout() {
    localStorage.removeItem("spliteasy_token");
    setUser(null);
    setSelectedGroup(null);
    setExpenses([]);
    setActiveSection("expenses");
    setError("");
  }

  async function handleAddExpense(expenseData) {
    try {
      const result = await apiRequest(
        `/api/groups/${selectedGroup._id}/expenses`,
        {
          method: "POST",
          body: JSON.stringify(expenseData),
        }
      );

      setExpenses((previousExpenses) => [
        result.data,
        ...previousExpenses,
      ]);

      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function handleDeleteExpense(expenseId) {
    try {
      await apiRequest(
        `/api/groups/${selectedGroup._id}/expenses/${expenseId}`,
        { method: "DELETE" }
      );

      setExpenses((previousExpenses) =>
        previousExpenses.filter(
          (expense) => expense._id !== expenseId
        )
      );
    } catch (err) {
      setError(err.message);
    }
  }

  function handleOpenGroup(group) {
    setSelectedGroup(group);
    setActiveSection("expenses");
    setError("");
  }

  if (checkingAuth) {
    return (
      <div className="app-wrapper">
        <Navbar />
        <main className="main-container text-center py-5">
          Checking your login...
        </main>
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <Navbar user={user} onLogout={handleLogout} />

      {!user ? (
        <AuthPage onAuthSuccess={handleAuthSuccess} />
      ) : !selectedGroup ? (
        <GroupDashboard
          user={user}
          onOpenGroup={handleOpenGroup}
        />
      ) : (
        <main className="main-container">
          <div className="group-page-heading">
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={() => {
                setSelectedGroup(null);
                setActiveSection("expenses");
                setError("");
              }}
            >
              <i className="bi bi-arrow-left me-2"></i>
              My Groups
            </button>

            <section className="hero-section">
              <h1>{selectedGroup.name}</h1>
              <p>
                <i className="bi bi-people-fill me-2"></i>
                {selectedGroup.members.join(" • ")}
              </p>
            </section>
          </div>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          {/* Switch between expenses and settlements */}
          <div className="d-flex flex-wrap gap-2 mb-4">
            <button
              className={`btn ${
                activeSection === "expenses"
                  ? "btn-primary"
                  : "btn-outline-primary"
              }`}
              onClick={() => {
                setActiveSection("expenses");
                setError("");
              }}
            >
              <i className="bi bi-receipt me-2"></i>
              Expenses
            </button>

            <button
              className={`btn ${
                activeSection === "settlements"
                  ? "btn-primary"
                  : "btn-outline-primary"
              }`}
              onClick={() => {
                setActiveSection("settlements");
                setError("");
              }}
            >
              <i className="bi bi-wallet2 me-2"></i>
              Settle Up
            </button>
          </div>

          {activeSection === "expenses" ? (
            <>
              <ExpenseForm
                members={selectedGroup.members}
                onAddExpense={handleAddExpense}
              />

              {loadingExpenses ? (
                <div className="app-card mt-4">
                  <p className="text-muted mb-0">
                    Loading expenses...
                  </p>
                </div>
              ) : (
                <ExpenseList
                  members={selectedGroup.members}
                  expenses={expenses}
                  onDeleteExpense={handleDeleteExpense}
                />
              )}
            </>
          ) : (
            <SettleUp groupId={selectedGroup._id} />
          )}
        </main>
      )}

      <footer className="app-footer">
        Travel together. Spend smarter. Stay friends.
      </footer>
    </div>
  );
}

export default App;
