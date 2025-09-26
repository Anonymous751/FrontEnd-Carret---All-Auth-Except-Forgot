import { useEffect, useState } from "react";
import { getJobs, deleteJob } from "../../../api/admin.api";

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const response = await getJobs({ page: 1, limit: 20 });

      // Check structure:
      console.log(response.data);

      // Adjust depending on API response
      // Example: if API returns { jobs: [...] }:
      setJobs(response.data.jobs || []); 
      // Or if API returns array directly: setJobs(response.data)
    } catch (err) {
      console.error(err);
      setError("Failed to fetch jobs.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (jobId) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    try {
      await deleteJob(jobId);
      setJobs((prev) => prev.filter((job) => job._id !== jobId));
    } catch (err) {
      console.error(err);
      alert("Failed to delete job.");
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  if (loading) return <p>Loading jobs...</p>;
  if (error) return <p>{error}</p>;
  if (!Array.isArray(jobs) || jobs.length === 0) return <p>No jobs found.</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-18">
      {jobs.map((job) => (
        <div
          key={job._id}
          className="border rounded-lg p-4 shadow hover:shadow-md transition"
        >
          <h3 className="text-lg font-semibold mb-2">{job.title}</h3>
          <p className="text-sm mb-2">{job.company}</p>
          <p className="text-sm text-gray-500 mb-4">{job.location}</p>

          <div className="flex gap-2">
            <button
              className="flex-1 py-1 px-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
              onClick={() => alert(`View job: ${job.title}`)}
            >
              View
            </button>
            <button
              className="flex-1 py-1 px-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
              onClick={() => alert(`Update job: ${job.title}`)}
            >
              Update
            </button>
            <button
              className="flex-1 py-1 px-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
              onClick={() => handleDelete(job._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default JobList;
