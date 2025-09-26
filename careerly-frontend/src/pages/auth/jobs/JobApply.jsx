import React, { useEffect, useState } from "react";
import { getJobs } from "../../../api/job.api";
import { motion } from "framer-motion";

const JobApply = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchJobs = async () => {
    try {
      const data = await getJobs();
      console.log("API response:", data);

      // Ensure jobs is always an array
      if (Array.isArray(data)) {
        setJobs(data);
      } else if (data && typeof data === "object") {
        setJobs([data]); // wrap single object in array
      } else {
        setJobs([]);
      }
    } catch (err) {
      console.error(err);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };
  fetchJobs();
}, []);


  if (loading) return <p className="text-center mt-10">Loading jobs...</p>;

  return (
    <div
      className="p-6 min-h-screen"
      style={{ backgroundColor: "var(--color-role-surface)", color: "var(--color-role-text)" }}
    >
      <h1 className="text-3xl font-bold mb-6">Job Listings</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job) => (
          <motion.div
            key={job._id || job.id}
            className="p-6 rounded-xl shadow-md cursor-pointer"
            style={{
              backgroundColor: "var(--color-role-surface)",
              border: `1px solid var(--color-role-primary)`,
            }}
            whileHover={{ scale: 1.05, backgroundColor: "var(--color-role-hover)" }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-xl font-semibold mb-2">{job.title}</h2>
            <p>{job.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default JobApply;
