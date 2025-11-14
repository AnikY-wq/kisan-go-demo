import { useState, useEffect } from 'react';
import adminService from '../../services/admin.service';

const AdminKYC = () => {
  const [kycList, setKycList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending');

  useEffect(() => {
    fetchKYC();
  }, [filter]);

  const fetchKYC = async () => {
    setLoading(true);
    try {
      const response = await adminService.getKYCList(filter);
      setKycList(response.data);
    } catch (error) {
      console.error('Error fetching KYC:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await adminService.updateKYCStatus(id, { status: 'approved', remarks: 'Approved by admin' });
      fetchKYC();
    } catch (error) {
      alert('Error approving KYC: ' + error.message);
    }
  };

  const handleReject = async (id) => {
    const remarks = prompt('Enter rejection reason:');
    if (remarks) {
      try {
        await adminService.updateKYCStatus(id, { status: 'rejected', remarks });
        fetchKYC();
      } catch (error) {
        alert('Error rejecting KYC: ' + error.message);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">KYC Management</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('pending')}
            className={`px-4 py-2 rounded ${filter === 'pending' ? 'bg-primary text-white' : 'bg-gray-200'}`}
          >
            Pending
          </button>
          <button
            onClick={() => setFilter('approved')}
            className={`px-4 py-2 rounded ${filter === 'approved' ? 'bg-primary text-white' : 'bg-gray-200'}`}
          >
            Approved
          </button>
          <button
            onClick={() => setFilter('rejected')}
            className={`px-4 py-2 rounded ${filter === 'rejected' ? 'bg-primary text-white' : 'bg-gray-200'}`}
          >
            Rejected
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">Loading KYC requests...</div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-4">User</th>
                <th className="text-left p-4">Document Type</th>
                <th className="text-left p-4">Document Number</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Submitted</th>
                <th className="text-left p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {kycList.map((kyc) => (
                <tr key={kyc._id} className="border-b">
                  <td className="p-4">
                    <div>
                      <p className="font-semibold">{kyc.user?.name || 'N/A'}</p>
                      <p className="text-sm text-gray-600">{kyc.user?.phone}</p>
                      <p className="text-sm text-gray-600">{kyc.user?.role}</p>
                    </div>
                  </td>
                  <td className="p-4">{kyc.documentType}</td>
                  <td className="p-4">{kyc.documentNumber}</td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        kyc.status === 'approved'
                          ? 'bg-green-100 text-green-800'
                          : kyc.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {kyc.status}
                    </span>
                  </td>
                  <td className="p-4">
                    {new Date(kyc.submittedAt).toLocaleDateString()}
                  </td>
                  <td className="p-4">
                    {kyc.status === 'pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApprove(kyc._id)}
                          className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(kyc._id)}
                          className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                    {kyc.adminRemarks && (
                      <p className="text-sm text-gray-600 mt-1">{kyc.adminRemarks}</p>
                    )}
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

export default AdminKYC;

