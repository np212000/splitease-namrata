
import { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

function GroupDashboard({ onOpenGroup }) {
  const [groups, setGroups] = useState([]);
  const [groupName, setGroupName] = useState("");
  const [membersText, setMembersText] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadGroups() {
    try {
      setError("");
      const result = await apiRequest("/api/groups");
      setGroups(result.groups || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadGroups();
  }, []);

  async function handleCreateGroup(event) {
    event.preventDefault();
    setError("");

    const members = membersText
      .split(",")
      .map((member) => member.trim())
      .filter(Boolean);

    if (!groupName.trim()) {
      setError("Please enter a group name.");
      return;
    }

    if (members.length < 2 || members.length > 6) {
      setError("Please enter between 2 and 6 members.");
      return;
    }

    setSaving(true);

    try {
      const result = await apiRequest("/api/groups", {
        method: "POST",
        body: JSON.stringify({
          name: groupName.trim(),
          members,
        }),
      });

      setGroups((previousGroups) => [
        result.group,
        ...previousGroups,
      ]);

      setGroupName("");
      setMembersText("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="main-container">
      <section className="hero-section">
        <h1>Every Trip, One Shared Wallet</h1>
        <p>Create a group, add your travel buddies, and keep expenses simple.</p>
      </section>

      <section className="app-card mb-4">
        <h4 className="section-heading">
          <i className="bi bi-people-fill section-icon group-icon"></i>
          Create a New Group
        </h4>

        <form onSubmit={handleCreateGroup}>
          <div className="mb-3">
            <label className="form-label">Group Name</label>
            <input
              type="text"
              className="form-control custom-input"
              placeholder="e.g. Goa Adventure 2026"
              value={groupName}
              onChange={(event) => setGroupName(event.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Group Members</label>
            <input
              type="text"
              className="form-control custom-input"
              placeholder="e.g. You, Rahul, Priya"
              value={membersText}
              onChange={(event) => setMembersText(event.target.value)}
            />
            <small className="text-muted">
              Enter 2–6 names, separated by commas.
            </small>
          </div>

          {error && (
            <div className="alert alert-danger py-2">{error}</div>
          )}

          <button
            type="submit"
            className="btn submit-expense-btn"
            disabled={saving}
          >
            {saving ? "Creating..." : "Create Group"}
          </button>
        </form>
      </section>

      <section className="app-card">
        <h4 className="section-heading">
          <i className="bi bi-suitcase-lg-fill section-icon list-icon"></i>
          My Travel Groups
        </h4>

        {loading ? (
          <p className="text-muted">Loading your groups...</p>
        ) : groups.length === 0 ? (
          <p className="text-muted">
            You haven't created any groups yet. Create your first travel group above!
          </p>
        ) : (
          <div className="group-grid">
            {groups.map((group) => (
              <div className="group-card" key={group._id}>
                <div>
                  <h5>{group.name}</h5>
                  <p className="text-muted mb-3">
                    <i className="bi bi-people me-2"></i>
                    {group.members.length} members
                  </p>
                </div>

                <button
                  className="btn submit-expense-btn w-100"
                  onClick={() => onOpenGroup(group)}
                >
                  Open Group
                  <i className="bi bi-arrow-right ms-2"></i>
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default GroupDashboard;
