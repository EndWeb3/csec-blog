import { NavLink } from "react-router";

function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="logo">
        ✍️ CSEC Blog
      </NavLink>
      <nav className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/new">New Post</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
