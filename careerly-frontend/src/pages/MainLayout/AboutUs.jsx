// src/pages/AboutUs.jsx
import React from "react";
import { motion } from "framer-motion";

const teamMembers = [
  {
    name: "Kamanpreet Singh",
    role: "Founder & CEO",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Simran Kaur",
    role: "CTO",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Rohit Sharma",
    role: "Lead Developer",
    image: "https://randomuser.me/api/portraits/men/55.jpg",
  },
  {
    name: "Neha Gupta",
    role: "Product Designer",
    image: "https://randomuser.me/api/portraits/women/66.jpg",
  },
];

const AboutUs = () => {
  return (
    <div
      className="min-h-screen p-8 pt-26"
      style={{
        backgroundColor: "var(--color-role-surface)",
        color: "var(--color-role-text)",
      }}
    >
      {/* Header */}
      <motion.h1
        className="text-5xl md:text-6xl font-bold text-center mb-12"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        About Us
      </motion.h1>

      {/* Company Mission */}
      <motion.div
        className="max-w-3xl mx-auto mb-16 text-center p-6 rounded-xl shadow-md"
        style={{ backgroundColor: "var(--color-role-hover)" }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
        <p className="text-lg">
          We aim to connect talented individuals with top companies worldwide.
          Our goal is to make career building effortless, engaging, and
          rewarding.
        </p>
      </motion.div>

      {/* Team Section */}
      <h2 className="text-4xl font-bold text-center mb-8">Meet Our Team</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {teamMembers.map((member, index) => (
          <motion.div
            key={member.name}
            className="flex flex-col items-center p-6 rounded-xl shadow-lg cursor-pointer"
            style={{
              backgroundColor: "var(--color-role-surface)",
              border: `2px solid var(--color-role-primary)`,
            }}
            whileHover={{
              scale: 1.05,
              backgroundColor: "var(--color-role-hover)",
              boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
            }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <img
              src={member.image}
              alt={member.name}
              className="w-32 h-32 rounded-full object-cover mb-4 border-2 border-var(--color-role-primary)"
            />
            <h3 className="text-xl font-semibold">{member.name}</h3>
            <p className="text-gray-500 dark:text-gray-300">{member.role}</p>
          </motion.div>
        ))}
      </div>

      {/* Call to Action */}
      <motion.div
        className="mt-16 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <p className="text-xl mb-4">
          Join us on our journey to create a better career experience.
        </p>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 rounded-full font-semibold text-white"
          style={{
            backgroundColor: "var(--color-role-primary)",
          }}
        >
          Get in Touch
        </motion.button>
      </motion.div>
    </div>
  );
};

export default AboutUs;
