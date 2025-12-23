import React from "react";

const Nav = () => {
  return (
    <header>
      <h1>
        My<span>Site</span>
      </h1>

      <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
        <button>Login</button>
      </nav>
    </header>
  );
};

export default Nav;
