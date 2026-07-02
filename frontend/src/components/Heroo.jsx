import React from "react";
import { motion } from "framer-motion";
import "./Heroo.css";

export default function Heroo() {
  return (
    <section className="hero">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="hero-title">
          ONE HEALTH <span>MEMBER PLAN</span>
        </h1>
        <p className="hero-subtitle">
          Simplify Healthcare.Save Time.Save Money
        </p>
        {/* <motion.button
          className="hero-btn"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          Get Started
        </motion.button> */}
      </motion.div>

      <motion.div
        className="hero-image"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <img
          src="https://th.bing.com/th/id/OIP.FzvJsP8BdetCIe33nltZiAHaDn?w=308&h=170&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
          alt="Hero"
        />
      </motion.div>
    </section>
  );
}
