// src/pages/admin/AdminSettingsPage.jsx
import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { useRole } from "../../../contexts/RoleContext";
import { getUsers } from "../../../api/admin.api";

const AdminSettingsPage = () => {
  const { role } = useRole();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [profile, setProfile] = useState({ firstName: "", lastName: "", email: "" });
  const fileInputRef = useRef(null);

  // Fetch all users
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

  // Select user for editing
  const handleSelectUser = (user) => {
    setSelectedUser(user);
    setProfile({ firstName: user.firstName, lastName: user.lastName, email: user.email });
  };

  // Update user details
//   const handleUpdateUser = async () => {
//     if (!selectedUser) return;
//     try {
//       await updateUserDetails(selectedUser._id, profile);
//       alert("User updated successfully!");
//       fetchUsers();
//     } catch (err) {
//       console.error("Update failed:", err);
//     }
//   };

  // Upload avatar
//   const handleUploadAvatar = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     try {
//       const formData = new FormData();
//       formData.append("avatar", file);
//       await uploadAvatar(formData);
//       alert("Profile picture updated!");
//     } catch (err) {
//       console.error("Avatar upload failed:", err);
//     }
//   };

  return (
    <div
      className="min-h-screen p-6 transition-colors duration-500 pt-18"
      data-role={role || ""}
      style={{ backgroundColor: "var(--color-role-surface)", color: "var(--color-role-text)" }}
    >
      <h1
        className="text-3xl font-extrabold mb-6"
        style={{ color: "var(--color-role-primary)" }}
      >
        Admin Settings
      </h1>

      {/* Upload Profile */}
      <motion.div
        className="p-6 mb-6 rounded-xl shadow-md bg-[var(--color-role-hover)] flex flex-col items-center gap-4"
        whileHover={{ scale: 1.02 }}
      >
        <h2 className="text-xl font-semibold" style={{ color: "var(--color-role-primary-dark)" }}>
          Upload Profile Picture
        </h2>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
        //   onChange={handleUploadAvatar}
          className="border p-2 rounded-md cursor-pointer hover:border-[var(--color-role-primary-dark)] transition"
        />
      </motion.div>

      {/* Update Selected User */}
      {selectedUser && (
        <motion.div
          className="p-6 mb-6 rounded-xl shadow-md bg-[var(--color-role-hover)]"
          whileHover={{ scale: 1.02 }}
        >
          <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--color-role-primary-dark)" }}>
            Update {selectedUser.firstName}'s Details
          </h2>
          <div className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="First Name"
              value={profile.firstName}
              onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
              className="p-2 rounded border hover:border-[var(--color-role-primary-dark)] transition"
            />
            <input
              type="text"
              placeholder="Last Name"
              value={profile.lastName}
              onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
              className="p-2 rounded border hover:border-[var(--color-role-primary-dark)] transition"
            />
            <input
              type="email"
              placeholder="Email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className="p-2 rounded border hover:border-[var(--color-role-primary-dark)] transition"
            />
            <button
              onClick={handleUpdateUser}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
            >
              Update
            </button>
          </div>
        </motion.div>
      )}

      {/* Users List */}
      <h2 className="text-2xl font-semibold mb-4" style={{ color: "var(--color-role-primary-dark)" }}>
        Users
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <motion.div
            key={user._id}
            className="p-4 rounded-xl shadow-md bg-[var(--color-role-hover)] cursor-pointer hover:shadow-xl transition"
            whileHover={{ scale: 1.03 }}
            onClick={() => handleSelectUser(user)}
          >
            <h3 className="text-lg font-semibold" style={{ color: "var(--color-role-primary-dark)" }}>
              {user.firstName} {user.lastName}
            </h3>
            <p style={{ color: "var(--color-role-text)" }}>Email: {user.email}</p>
            <p style={{ color: "var(--color-role-text)" }}>Role: {user.role}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AdminSettingsPage;
