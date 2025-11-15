import React from "react";
import { motion } from "framer-motion";
import "./About.css";

const About = () => {
  return (
    <motion.div
      className="about-section min-h-screen flex flex-col justify-center items-center text-center px-4"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold mb-6">
        About <span>City Helper</span>
      </h1>

      {/* Description */}
      <p className="text-gray-700 max-w-3xl text-lg md:text-xl leading-relaxed mb-10">
        City Helper is your digital partner for travel inspiration and
        professional growth. We blend technology, creativity, and exploration
        into one experience — helping you build your portfolio, connect with
        new places, and unlock fresh opportunities.
      </p>

      {/* Mission Section */}
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl w-full">
        <motion.div className="about-card" whileHover={{ scale: 1.05 }}>
          <h2>🌆 Our Vision</h2>
          <p>
            Empower individuals and travelers to showcase their work, journeys,
            and creativity through simple digital tools.
          </p>
        </motion.div>

        <motion.div className="about-card" whileHover={{ scale: 1.05 }}>
          <h2>💼 Our Mission</h2>
          <p>
            To create modern web platforms that connect ideas, travel, and
            professional identity — helping users grow their portfolio and
            opportunities.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default About;
