import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRole } from "../../../contexts/RoleContext.jsx";
import { getUsers, deleteUser } from "../../../api/admin.api.js";

const TotalUsersPage = () => {
  const { role } = useRole();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const cardClasses =
    "p-6 rounded-xl shadow-md transition-all duration-500 cursor-pointer " +
    "hover:-translate-y-2 hover:shadow-xl";

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await getUsers();
      setUsers(res.data);
    } catch (err) {
      console.error("Failed to fetch users:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await deleteUser(id);
        setUsers(users.filter((user) => user._id !== id));
      } catch (err) {
        console.error("Failed to delete user:", err);
      }
    }
  };

  return (
    <div
      className="min-h-screen p-6 transition-colors duration-500 pt-18"
      data-role={role || ""}
      style={{
        backgroundColor: "var(--color-role-surface)",
        color: "var(--color-role-text)",
      }}
    >
      <h1
        className="text-3xl font-extrabold mb-6 transition-colors duration-500"
        style={{ color: "var(--color-role-primary)" }}
      >
        Total Users
      </h1>

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <motion.div
              key={user._id}
              className={cardClasses}
              style={{
                backgroundColor: "var(--color-role-hover)",
                border: "1px solid var(--color-border)",
                color: "var(--color-role-text)", // text color changes with theme
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <h2 className="text-lg font-semibold mb-2 text-role-primary-dark">
  {user.firstName} {user.lastName}
</h2>

<p style={{ color: "var(--color-role-text)", marginBottom: "6px" }}>
  Email: {user.email}
</p>
<p style={{ color: "var(--color-role-text)", marginBottom: "6px" }}>
  Role: {user.role}
</p>
              <div className="flex justify-between mt-4">
                <button className="px-3 py-1 rounded-md bg-blue-500 text-white hover:bg-blue-600 transition">
                  View
                </button>
                <button className="px-3 py-1 rounded-md bg-yellow-500 text-white hover:bg-yellow-600 transition">
                  Update
                </button>
                <button
                  className="px-3 py-1 rounded-md bg-red-500 text-white hover:bg-red-600 transition"
                  onClick={() => handleDelete(user._id)}
                >
                  Delete
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TotalUsersPage;
