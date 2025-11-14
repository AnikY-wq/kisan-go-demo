import { useState, useEffect } from 'react';
import jobService from '../../services/job.service';

const AdminJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const response = await jobService.getJobs({ limit: 100 });
      setJobs(response.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Job Management</h1>

      {loading ? (
        <div className="text-center py-12">Loading jobs...</div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-4">Title</th>
                <th className="text-left p-4">Work Type</th>
                <th className="text-left p-4">Farmer</th>
                <th className="text-left p-4">Wage</th>
                <th className="text-left p-4">Workers</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job._id} className="border-b">
                  <td className="p-4">{job.title}</td>
                  <td className="p-4">{job.workType}</td>
                  <td className="p-4">{job.farmer?.name || job.farmer?.phone}</td>
                  <td className="p-4">₹{job.wage}/{job.wagePeriod}</td>
                  <td className="p-4">
                    {job.workersHired}/{job.workersNeeded}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        job.status === 'active' || job.status === 'approved'
                          ? 'bg-green-100 text-green-800'
                          : job.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {job.status}
                    </span>
                  </td>
                  <td className="p-4">
                    {new Date(job.startDate).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminJobs;

