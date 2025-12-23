import React from "react";

const Home = () => {
  return (
    <section className="home" id="home">
      <div className="home-container">
        <div className="part1">
          <h1>
            Welcome to <br /> <span>My Website</span>
          </h1>
          <p>
            I build modern, responsive and interactive websites using React.
          </p>
          <button>Explore More</button>
        </div>

        <div className="part2">
          <img
            src="https://illustrations.popsy.co/gray/web-design.svg" alt="home"/>
        </div>
      </div>
    </section>
  );
};

export default Home;
