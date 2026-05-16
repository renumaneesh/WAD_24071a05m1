import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Insurance Management System</h2>

      <div className="nav-links">
        <Link to="/">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/policy">Policy</Link>
        <Link to="/payment">Payment</Link>
        <Link to="/claims">Claims</Link>
      </div>
    </nav>
  );
}

export default Navbar;