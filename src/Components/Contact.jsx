import React from "react";
import aboutContactImg from "../assets/about-contact.png";
const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="cpart1">
        <h1>Contact Me!</h1>

        <form>
          <label>Name</label>
          <input type="text" placeholder="Enter your name" />

          <label>Email</label>
          <input type="email" placeholder="Enter your email" />

          <label>Message</label>
          <input type="text" placeholder="Your message" />

          <button type="submit">Send</button>
        </form>
      </div>

      <div className="cpart2">
        <img
          src={aboutContactImg}alt="contact"/>
      </div>
    </section>
  );
};

export default Contact;
