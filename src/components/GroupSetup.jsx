import { useState } from "react";

function GroupSetup({groupName, setGroupName, members, onAddMember})
{
  //manages the friend's name and validation message.
  const [memberName, setMemberName] = useState("");
  const [error, setError] = useState("");

  function handleAddmember(event)
  {
    event.preventDefault();

    // removes unnecessary spaces.
    const name = memberName.trim();

    if(!name)
    {
      setError("Plese Enter Friend's name.");
      return;
    }

    // prevents adding more than six people.
    if(members.length >= 6)
    {
      setError("You can add a maximum of 6 people.");
      return;
    }

    // checks whether the name already exists.
    const alreadyExists = members.some((member) => member.toLowerCase() === name.toLocaleLowerCase());

    if(alreadyExists)
    {
      setError("This person is already in your group.");
      return;
    }

    onAddMember(name); //sends the new name to the parent component.
    setMemberName("");
    setError("");
  }

  return(
    <section className="app-card group-card">
      <div className="section-heading">
        <div className="section-icon group-icon"><i className="bi bi-people-fill"></i></div>

        <div>
          <span className="section-number">01 - YOUR TRAVEL GROUP</span>
          <h2>Who's going with you ?</h2>
          <p>Add your travel buddies to get started.</p>
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="groupName" className="form-label">Trip name</label>

        <input id = "groupName" type = "text" className="form-control custom-input"
        placeholder="e.g. Goa Adventure 2026" value={groupName}
        onChange={(event) => setGroupName(event.target.value)} maxLength={50}/>
      </div>

      <form onSubmit={handleAddmember}>
        <label htmlFor="memberName" className="form-label">Add a friend</label>

        <div className="input-group">
          <input id = "memberName" type = "text" className="form-control custom-input"
          placeholder="Enter friend's name" value={memberName}
          onChange={(event) => {setMemberName(event.target.value); setError("")}}
          maxLength={30} disabled = {members.length >= 6}/>

          <button type="submit" className="btn add-friend-btn" disabled = {members.length >= 6}>
            <i className="bi bi-plus-lg me-1">Add</i>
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
          <p>No friends added yet. Start building your group !</p>
        ): (
          members.map((member, index)=> (
            <div className="member-chip" key={member}>
              <span className="member-avatar">{member.charAt(0).toUpperCase()}</span>

              <span>{member}</span>

              {index === 0 && (<span className="you-tag">First-member</span>)}
            </div>
          ))
        )}
      </div>

      <p className="group-hint">
        <i className="bi bi-info-circle me-1">Add at least 2 people and maximum of 6 people.</i>
      </p>

    </section>
  );
}

export default GroupSetup;