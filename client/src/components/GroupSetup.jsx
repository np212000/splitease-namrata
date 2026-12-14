
import { useState } from "react";

function GroupSetup({ groupName, setGroupName, members, onAddMember }) {
  const [memberName, setMemberName] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleAddMember(event) {
    event.preventDefault();

    const name = memberName.trim();

    if (!name) {
      setError("Please enter your friend's name.");
      return;
    }

    if (members.length >= 6) {
      setError("You can add a maximum of 6 people.");
      return;
    }

    const alreadyExists = members.some(
      (member) => member.name.toLowerCase() === name.toLowerCase()
    );

    if (alreadyExists) {
      setError("This person is already in your group.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await onAddMember(name);

      setMemberName("");
    } catch (error) {
      setError(error.message || "Unable to add this person.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="app-card group-card">
      <div className="section-heading">
        <div className="section-icon group-icon">
          <i className="bi bi-people-fill"></i>
        </div>

        <div>
          <span className="section-number">01 - YOUR TRAVEL GROUP</span>
          <h2>Who's going with you ?</h2>
          <p>Add your travel buddies to get started.</p>
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="groupName" className="form-label">
          Trip name
        </label>

        <input
          id="groupName"
          type="text"
          className="form-control custom-input"
          placeholder="e.g. Goa Adventure 2026"
          value={groupName}
          onChange={(event) => setGroupName(event.target.value)}
          maxLength={50}
        />
      </div>

      <form onSubmit={handleAddMember}>
        <label htmlFor="memberName" className="form-label">
          Add a friend
        </label>

        <div className="input-group">
          <input
            id="memberName"
            type="text"
            className="form-control custom-input"
            placeholder="Enter friend's name"
            value={memberName}
            onChange={(event) => {
              setMemberName(event.target.value);
              setError("");
            }}
            maxLength={30}
            disabled={members.length >= 6 || saving}
          />

          <button
            type="submit"
            className="btn add-friend-btn"
            disabled={members.length >= 6 || saving}
          >
            <i className="bi bi-plus-lg me-1"></i>
            {saving ? "Adding..." : "Add"}
          </button>
        </div>

        {error && <p className="error-message mt-2">{error}</p>}
      </form>

      <div className="members-heading">
        <span>GROUP MEMBERS</span>
        <span>{members.length}/6 people</span>
      </div>

      <div className="member-list">
        {members.length === 0 ? (
          <p>No friends added yet. Start building your group!</p>
        ) : (
          members.map((member, index) => (
            <div className="member-chip" key={member._id}>
              <span className="member-avatar">
                {member.name.charAt(0).toUpperCase()}
              </span>

              <span>{member.name}</span>

              {index === 0 && (
                <span className="you-tag">First-member</span>
              )}
            </div>
          ))
        )}
      </div>

      <p className="group-hint">
        <i className="bi bi-info-circle me-1"></i>
        Add at least 2 people and maximum of 6 people.
      </p>
    </section>
  );
}

export default GroupSetup;
