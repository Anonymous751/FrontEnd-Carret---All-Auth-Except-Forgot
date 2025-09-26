// src/pages/auth/jobs/Recruiter/RecruiterJobPage.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getJobsByRecruiter } from "../../../../api/job.api";

const RecruiterJobPage = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("Authentication token missing. Please login.");

        const data = await getJobsByRecruiter(token); // fetch all recruiter jobs
        setJobs(data);
      } catch (err) {
        console.error("Error fetching recruiter jobs:", err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  return (
    <div
      className="min-h-screen p-8 transition-colors duration-500"
      style={{
        backgroundColor: "var(--color-role-surface, #f9fafb)",
        color: "var(--color-role-text, #111827)",
      }}
    >
      <motion.h1
        className="text-4xl font-bold text-center mb-10"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        My Posted Jobs
      </motion.h1>

      {loading ? (
        <motion.p
          className="text-center text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Loading jobs...
        </motion.p>
      ) : error ? (
        <motion.p
          className="text-center text-lg text-red-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {error}
        </motion.p>
      ) : jobs.length === 0 ? (
        <motion.p
          className="text-center text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          You have not posted any jobs yet.
        </motion.p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job, index) => (
            <motion.div
              key={job._id}
              className="p-6 rounded-xl shadow-lg border cursor-pointer transition-all"
              style={{
                backgroundColor: "var(--color-role-surface, #ffffff)",
                borderColor: "var(--color-role-primary, #3b82f6)",
                color: "var(--color-role-text, #111827)",
              }}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{
                scale: 1.05,
                backgroundColor: "var(--color-role-hover, #e0f2fe)",
                boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
              }}
            >
              <h2
                className="text-2xl font-semibold mb-2"
                style={{ color: "var(--color-role-primary-dark, #2563eb)" }}
              >
                {job.title}
              </h2>
              <p className="mb-1 font-medium">{job.company}</p>
              <p className="mb-1">{job.location}</p>
              <p className="mb-3 text-sm opacity-80">
                {job.description?.slice(0, 100)}...
              </p>

              <motion.button
                className="px-4 py-2 rounded-full text-sm font-semibold shadow-md transition-all"
                style={{
                  background: "linear-gradient(to right, var(--color-role-primary, #3b82f6), var(--color-role-primary-dark, #2563eb))",
                  color: "var(--color-role-button-text, #ffffff)",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => alert("Future: Navigate to job details page")}
              >
                View Details
              </motion.button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecruiterJobPage;
