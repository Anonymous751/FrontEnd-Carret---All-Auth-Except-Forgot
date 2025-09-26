// src/pages/HomePage.jsx
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Briefcase, Search, Star, UserCheck } from "lucide-react";
import { Link } from "react-router-dom";
import Typed from "typed.js";
import { useTheme } from "../../contexts/ThemeContext";

const HomePage = () => {
  const typedRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: ["Build Your Career", "Build Your Resume"],
      typeSpeed: 100,
      backSpeed: 80,
      backDelay: 1200,
      startDelay: 500,
      loop: true,
    });
    return () => typed.destroy();
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-role-surface)] text-[var(--color-role-text)] transition-colors duration-500 pt-16">

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-16 px-4 sm:py-20 sm:px-6 md:py-24 md:px-12
                          bg-gradient-to-r from-[var(--color-role-primary)] to-[var(--color-role-primary-dark)] text-white shadow-lg rounded-b-3xl">
        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 sm:mb-6 md:mb-8 drop-shadow-lg"
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span ref={typedRef}></span>
        </motion.h1>
        <motion.p
          className="text-sm sm:text-lg md:text-xl mb-6 sm:mb-8 md:mb-10 max-w-md sm:max-w-xl md:max-w-2xl opacity-90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Find top jobs, create professional resumes, and showcase your skills to employers worldwide.
        </motion.p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <Link
            to="/login"
            className="px-6 py-3 bg-[var(--color-role-surface)] text-[var(--color-role-primary)] rounded-xl font-semibold shadow-lg hover:scale-105 transition transform duration-300 text-center"
          >
            Get Started
          </Link>
          <Link
            to="/register"
            className="px-6 py-3 border border-[var(--color-role-primary)] text-[var(--color-role-primary)] rounded-xl font-semibold hover:bg-[var(--color-role-primary)] hover:text-white shadow-lg transition transform duration-300 text-center"
          >
            Register Now
          </Link>
        </div>
      </section>

      {/* Search Bar */}
      <section className="flex justify-center -mt-8 px-4 sm:px-6 md:-mt-10">
        <div className="w-full max-w-md sm:max-w-xl md:max-w-2xl bg-[var(--color-role-surface)] shadow-xl rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-3 border border-[var(--color-role-hover)] transition-colors duration-500">
          <Search className="text-[var(--color-role-primary)] text-2xl" />
          <input
            type="text"
            placeholder="Search jobs, skills, companies..."
            className="flex-1 bg-transparent outline-none px-2 py-2 sm:py-0 text-[var(--color-role-text)]"
          />
          <button className="w-full sm:w-auto px-5 py-2 bg-[var(--color-role-primary)] text-white font-semibold rounded-xl shadow hover:opacity-90 transition">
            Search
          </button>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12">
        <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-bold text-center mb-8 sm:mb-10 md:mb-12 text-[var(--color-role-primary)]">
          Featured Jobs
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {[1,2,3].map((job) => (
            <motion.div
              key={job}
              className="p-4 sm:p-6 md:p-6 bg-[var(--color-role-surface)] rounded-2xl shadow-md border border-[var(--color-role-hover)] hover:shadow-xl transition transform duration-300"
              whileHover={{ scale: 1.03 }}
            >
              <h3 className="text-lg sm:text-xl md:text-xl font-semibold mb-2 text-[var(--color-role-primary)]">Frontend Developer</h3>
              <p className="text-xs sm:text-sm md:text-sm text-[var(--color-role-hover)] mb-2 sm:mb-3">Google • Remote</p>
              <p className="text-xs sm:text-sm md:text-sm mb-3 text-[var(--color-role-text)]">
                Work with React, Tailwind CSS, and modern frontend tools.
              </p>
              <Link
                to="/jobs/1"
                className="px-3 sm:px-4 py-2 sm:py-2 bg-[var(--color-role-primary)] text-white rounded-lg text-xs sm:text-sm md:text-sm font-semibold hover:bg-[var(--color-role-primary-dark)] transition"
              >
                Apply Now
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 bg-[var(--color-role-hover)] rounded-t-3xl transition-colors duration-500">
        <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-bold text-center mb-8 sm:mb-10 md:mb-12 text-[var(--color-role-primary)]">
          Why Choose Careerly?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 text-center">
          <motion.div whileHover={{ scale: 1.03 }} className="p-6 sm:p-8 bg-[var(--color-role-surface)] rounded-2xl shadow-md border border-[var(--color-role-hover)]">
            <UserCheck className="mx-auto text-4xl sm:text-5xl md:text-5xl text-[var(--color-role-primary)] mb-3 sm:mb-4" />
            <h3 className="text-lg sm:text-xl md:text-xl font-semibold mb-2 sm:mb-3">Verified Employers</h3>
            <p className="text-xs sm:text-sm md:text-sm text-[var(--color-role-hover)]">
              We only partner with trusted companies for safe job applications.
            </p>
          </motion.div>
          <motion.div whileHover={{ scale: 1.03 }} className="p-6 sm:p-8 bg-[var(--color-role-surface)] rounded-2xl shadow-md border border-[var(--color-role-hover)]">
            <Briefcase className="mx-auto text-4xl sm:text-5xl md:text-5xl text-[var(--color-role-primary)] mb-3 sm:mb-4" />
            <h3 className="text-lg sm:text-xl md:text-xl font-semibold mb-2 sm:mb-3">Diverse Roles</h3>
            <p className="text-xs sm:text-sm md:text-sm text-[var(--color-role-hover)]">
              Explore thousands of jobs across industries.
            </p>
          </motion.div>
          <motion.div whileHover={{ scale: 1.03 }} className="p-6 sm:p-8 bg-[var(--color-role-surface)] rounded-2xl shadow-md border border-[var(--color-role-hover)]">
            <Star className="mx-auto text-4xl sm:text-5xl md:text-5xl text-[var(--color-role-primary)] mb-3 sm:mb-4" />
            <h3 className="text-lg sm:text-xl md:text-xl font-semibold mb-2 sm:mb-3">Resume Builder</h3>
            <p className="text-xs sm:text-sm md:text-sm text-[var(--color-role-hover)]">
              Create professional resumes with ease and apply directly.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
