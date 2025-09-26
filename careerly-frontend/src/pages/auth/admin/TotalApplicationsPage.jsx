// src/pages/admin/TotalApplicationsPage.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRole } from "../../../contexts/RoleContext";
import { getApplications, deleteApplication } from "../../../api/admin.api";

const TotalApplicationsPage = () => {
  const { role } = useRole();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const cardClasses =
    "p-6 rounded-xl shadow-md transition-all duration-500 cursor-pointer " +
    "hover:-translate-y-2 hover:shadow-xl hover:shadow-[var(--color-role-primary)]/30";

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const res = await getApplications();
      console.log("Applications API response:", res.data);
      setApplications(res.data); // assuming res.data is an array
    } catch (err) {
      console.error("Failed to fetch applications:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this application?")) {
      try {
        await deleteApplication(id);
        setApplications(applications.filter((app) => app._id !== id));
      } catch (err) {
        console.error("Failed to delete application:", err);
      }
    }
  };

  if (loading) return <p className="p-6">Loading applications...</p>;
  if (applications.length === 0) return <p className="p-6">No applications found.</p>;

  return (
    <div
      className="min-h-screen p-6 pt-18 transition-colors duration-500"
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
        All Applications
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {applications.map((app) => (
          <motion.div
            key={app._id}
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
              Application ID: {app._id}
            </h2>
            <p style={{ color: "var(--color-role-text)", marginBottom: "6px" }}>
              Job ID: {app.job}
            </p>
            <p style={{ color: "var(--color-role-text)", marginBottom: "6px" }}>
              Seeker ID: {app.seeker}
            </p>
            <p style={{ color: "var(--color-role-text)", marginBottom: "6px" }}>
              Message: {app.message}
            </p>
            <p style={{ color: "var(--color-role-text)", marginBottom: "6px" }}>
              Expected Salary: ${app.expectedSalary.toLocaleString()}
            </p>
            <p style={{ color: "var(--color-role-text)", marginBottom: "6px" }}>
              Portfolio: <a href={app.portfolioUrl} target="_blank" rel="noopener noreferrer" className="underline text-blue-600">{app.portfolioUrl}</a>
            </p>
            <p style={{ color: "var(--color-role-text)", marginBottom: "6px" }}>
              Status: {app.status || "Pending"}
            </p>

            <div className="flex justify-between mt-4">
              <button
                className="px-3 py-1 rounded-md bg-blue-500 text-white hover:bg-blue-600 transition"
                onClick={() => alert(`View application: ${app._id}`)}
              >
                View
              </button>
              <button
                className="px-3 py-1 rounded-md bg-yellow-500 text-white hover:bg-yellow-600 transition"
                onClick={() => alert(`Update application: ${app._id}`)}
              >
                Update
              </button>
              <button
                className="px-3 py-1 rounded-md bg-red-500 text-white hover:bg-red-600 transition"
                onClick={() => handleDelete(app._id)}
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

export default TotalApplicationsPage;
