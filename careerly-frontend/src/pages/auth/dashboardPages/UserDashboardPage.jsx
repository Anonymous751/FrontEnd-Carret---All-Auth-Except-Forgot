import React from "react";

const UserDashboardPage = () => {
  return (
    <>
      <h1 className="text-3xl font-bold mb-6">User Dashboard</h1>

      {/* Example Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-2">Jobs Applied</h2>
          <p className="text-gray-600">You have applied to 5 jobs this month.</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-2">Resume Status</h2>
          <p className="text-gray-600">Your resume is 80% complete.</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-2">Profile Views</h2>
          <p className="text-gray-600">Your profile was viewed 20 times this week.</p>
        </div>
      </div>
    </>
  );
};

export default UserDashboardPage;
