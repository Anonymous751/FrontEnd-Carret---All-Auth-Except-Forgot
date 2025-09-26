// src/pages/admin/AdminDashboardPage.jsx
import React from "react";
import { useRole } from "../../../contexts/RoleContext";
import CountUp from "react-countup";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const AdminDashboardPage = () => {
  const { role } = useRole(); // should be "admin" when logged in

  const cardClasses =
    "p-6 rounded-xl shadow-md transition-all duration-500 cursor-pointer " +
    "hover:-translate-y-2 hover:shadow-xl hover:shadow-[var(--color-role-primary)]/30";

  // Mock stats
  const stats = [
    { title: "Total Users", value: 1250 },
    { title: "Total Jobs", value: 320 },
    { title: "Applications", value: 875 },
    { title: "Resumes", value: 540 },
  ];

  // Bar chart data
  const barData = [
    { name: "Jan", jobs: 30 },
    { name: "Feb", jobs: 50 },
    { name: "Mar", jobs: 45 },
    { name: "Apr", jobs: 60 },
    { name: "May", jobs: 75 },
    { name: "Jun", jobs: 40 },
  ];

  // Pie chart data
  const pieData = [
    { name: "Users", value: 1250 },
    { name: "Jobs", value: 320 },
    { name: "Applications", value: 875 },
    { name: "Resumes", value: 540 },
  ];

  const COLORS = [
    "var(--color-role-primary)",
    "var(--color-role-primary-dark)",
    "var(--color-role-text)",
    "var(--color-role-hover)",
  ];

  return (
    <div
      className="min-h-screen p-6 transition-colors duration-500 pt-18"
      data-role={role || ""}
      style={{
        backgroundColor: "var(--color-role-surface)",
        color: "var(--color-role-text)",
      }}
    >
      {/* Page Header */}
      <h1
        className="text-3xl font-extrabold mb-6"
        style={{ color: "var(--color-role-primary)" }}
      >
        Admin Dashboard
      </h1>

      {/* Stats Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, i) => (
          <div
            key={i}
            className={cardClasses}
            style={{
              backgroundColor: "var(--color-role-hover)",
              border: "1px solid var(--color-border)",
              color: "var(--color-role-text)", // base text color
            }}
          >
            <h2
              className="text-lg font-semibold mb-2"
              style={{
                color:
                  "var(--color-role-text)", // use light text in dark mode automatically
              }}
            >
              {stat.title}
            </h2>
            <p className="text-2xl font-bold">
              <CountUp
                end={stat.value}
                duration={2.5}
                separator=","
                style={{ color: "inherit" }}
              />
            </p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Bar Chart */}
        <div
          className={cardClasses}
          style={{
            backgroundColor: "var(--color-role-hover)",
            border: "1px solid var(--color-border)",
          }}
        >
          <h2
            className="text-lg font-semibold mb-4"
            style={{ color: "var(--color-role-primary-dark)" }}
          >
            Jobs Posted Per Month
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <XAxis dataKey="name" stroke="var(--color-role-text)" />
              <YAxis stroke="var(--color-role-text)" />
              <Tooltip />
              <Bar dataKey="jobs" fill="var(--color-role-primary)" radius={6} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div
          className={cardClasses}
          style={{
            backgroundColor: "var(--color-role-hover)",
            border: "1px solid var(--color-border)",
          }}
        >
          <h2
            className="text-lg font-semibold mb-4"
            style={{ color: "var(--color-role-primary-dark)" }}
          >
            Platform Overview
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                fill="var(--color-role-primary)"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
