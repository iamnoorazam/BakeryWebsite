import React from "react";

const Navbar = () => {
  return (
    <header className="navbar">
      <h1 className="logo">🍰 Sweet Crumbs</h1>
      <nav>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#cakes">Cakes</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      <a href="#order" className="btn">Order Now</a>
    </header>
  );
};

export default Navbar;
