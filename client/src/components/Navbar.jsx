
function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar navbar-expand-lg travel-navbar">
      <div className="container">
        <a
          className="navbar-brand d-flex align-items-center gap-2"
          href="#"
          onClick={(event) => event.preventDefault()}
        >
          <span className="brand-icon">
            <i className="bi bi-airplane-fill"></i>
          </span>

          <span>
            Split <span className="brand-highlight">Easy</span>
          </span>
        </a>

        {user && (
          <div className="d-flex align-items-center gap-3">
            <span className="navbar-tag">
              <i className="bi bi-person-circle me-2"></i>
              {user.name}
            </span>

            <button
              className="btn btn-outline-light btn-sm"
              onClick={onLogout}
            >
              <i className="bi bi-box-arrow-right me-1"></i>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
