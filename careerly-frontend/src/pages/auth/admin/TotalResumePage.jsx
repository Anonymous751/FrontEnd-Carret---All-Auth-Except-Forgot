// src/pages/admin/TotalResumePage.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRole } from "../../../contexts/RoleContext";
import { getResumes, deleteResume } from "../../../api/admin.api";

const TotalResumePage = () => {
  const { role } = useRole();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Card styling
  const cardClasses =
    "p-6 rounded-xl shadow-md transition-all duration-500 cursor-pointer " +
    "hover:-translate-y-2 hover:shadow-xl hover:shadow-[var(--color-role-primary)]/30";

  // Fetch resumes
  const fetchResumes = async () => {
    try {
      setLoading(true);
      const res = await getResumes({ page: 1, limit: 100 }); // fetch 100 resumes at once
      console.log("Resumes API response:", res.data);
     setResumes(res.data.resumes);  // <-- use res.data.resumes
    } catch (err) {
      console.error("Failed to fetch resumes:", err);
      setResumes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  // Delete resume
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this resume?")) {
      try {
        await deleteResume(id);
        setResumes(resumes.filter((r) => r._id !== id));
      } catch (err) {
        console.error("Failed to delete resume:", err);
      }
    }
  };

  if (loading) return <p className="p-6">Loading resumes...</p>;
  if (resumes.length === 0) return <p className="pt-20">No resumes found.</p>;

  return (
    <div
      className="min-h-screen p-6 transition-colors duration-500 pt-26"
      data-role={role || ""}
      style={{
        backgroundColor: "var(--color-role-surface)",
        color: "var(--color-role-text)",
      }}
    >
      <h1
        className="text-3xl font-extrabold mb-6"
        style={{ color: "var(--color-role-primary)" }}
      >
        All Resumes
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {resumes.map((resume) => (
          <motion.div
            key={resume._id}
            className={cardClasses}
            style={{
              backgroundColor: "var(--color-role-hover)",
              border: "1px solid var(--color-border)",
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <h2
  className="text-lg font-semibold mb-2 transition-colors duration-500"
  style={{ color: "var(--color-role-primary-dark)" }}
>
  {resume.title || "Untitled Resume"}
</h2>

<p className="mb-1" style={{ color: "var(--color-role-text)" }}>
  Owner ID: {resume.owner}
</p>

{resume.salary && (
  <p className="mb-1 font-medium" style={{ color: "var(--color-role-text)" }}>
    Salary: ${resume.salary.toLocaleString()}
  </p>
)}

{resume.tags && resume.tags.length > 0 && (
  <div className="mb-2 flex flex-wrap gap-2">
    {resume.tags.map((tag, idx) => (
      <span
        key={idx}
        className="px-2 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-medium dark:bg-blue-700 dark:text-blue-100"
      >
        {tag}
      </span>
    ))}
  </div>
)}

{resume.skills && (
  <p className="mb-2" style={{ color: "var(--color-role-text)" }}>
    Skills: {resume.skills.join(", ")}
  </p>
)}

            <div className="flex justify-between mt-4">
              <button
                className="px-3 py-1 rounded-md bg-blue-500 text-white hover:bg-blue-600 transition"
                onClick={() => alert(`View resume: ${resume.firstName}`)}
              >
                View
              </button>
              <button
                className="px-3 py-1 rounded-md bg-yellow-500 text-white hover:bg-yellow-600 transition"
                onClick={() => alert(`Update resume: ${resume.firstName}`)}
              >
                Update
              </button>
              <button
                className="px-3 py-1 rounded-md bg-red-500 text-white hover:bg-red-600 transition"
                onClick={() => handleDelete(resume._id)}
              >
                Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TotalResumePage;
