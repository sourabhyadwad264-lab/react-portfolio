import React from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

function ContactUs() {
  return (
    <motion.div
      className="contact"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <h1>Get In Touch</h1>

      <p className="contact-text">
        Have a project idea or want to collaborate? Feel free to connect with me.
      </p>

      {/* Contact Info */}
      <div className="contact-info">

        <div className="info-card">
          <FaEnvelope className="icon" />
          <p>yourmail@gmail.com</p>
        </div>

        <div className="info-card">
          <FaGithub className="icon" />
          <a href="https://github.com/yourusername">
            GitHub Profile
          </a>
        </div>

        <div className="info-card">
          <FaLinkedin className="icon" />
          <a href="https://linkedin.com/in/yourusername">
            LinkedIn Profile
          </a>
        </div>

      </div>

      {/* Contact Form */}
      <form className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea placeholder="Write your message..."></textarea>

        <button type="submit">Send Message</button>
      </form>
    </motion.div>
  );
}

export default ContactUs;