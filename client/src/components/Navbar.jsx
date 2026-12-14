function Navbar()
{
  return(
    <nav className="navbar navbar-expand-lg travel-navbar">
      <div className="container">

        <a className="navbar-brand d-flex align-items-center gap-2" href="#">
          <span className="brand-icon"><i className="bi bi-airplane-fill"></i></span>
          <span>Split <span className="brand-highlight">Easy</span></span>
        </a>

        <span className="navbar-tag"><i className="bi bi-globe-americas me-2">TRAVEL MODE</i></span>

      </div>
    </nav>
  );
}

export default Navbar;