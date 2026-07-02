// 

import React, { useState } from "react";
import { motion } from "framer-motion";
import "./Registerd.css";

export default function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Registration submitted:", formData);
    // 🔑 Replace with your API call
  };

  return (
    <section className="hero3">
      {/* Overlay */}
      <div className="overlay"></div>

      {/* Hero Content */}
      <motion.div
        className="hero3-content"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="hero3-title">
          Join <span>Our Community</span>
        </h1>
        <p className="hero3-subtitle">
          Create your account and start exploring amazing features.
        </p>
      </motion.div>

      {/* Registration Form */}
      <motion.div
        className="hero3-form"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            className="input-field"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="input-field"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="input-field"
          />
          <motion.button
            type="submit"
            className="btnnn"
            // whileHover={{ scale: 1.05 }}
            // whileTap={{ scale: 0.95 }}
          >
            Sign Up
          </motion.button>
        </form>
      </motion.div>
    </section>
  );
}
