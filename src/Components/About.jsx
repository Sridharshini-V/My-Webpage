import React from "react";
import aboutContactImg from "../assets/about-contact.png";
const About = () => {
  return (
    <section className="about" id="about">
      <div className="abpart1">
        <img src={aboutContactImg} alt="about"/>
      </div>

      <div className="abpart2">
        <h1>About Me!</h1>
        <p>
          I am a passionate frontend developer who enjoys creating beautiful
          and user-friendly web applications using React, HTML, CSS, and
          JavaScript.
        </p>
      </div>
    </section>
  );
};

export default About;
