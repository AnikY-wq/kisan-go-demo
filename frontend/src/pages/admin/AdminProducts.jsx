import { useState, useEffect } from 'react';
import productService from '../../services/product.service';
import adminService from '../../services/admin.service';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, pending, approved, rejected

  useEffect(() => {
    fetchProducts();
  }, [filter]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await productService.getProducts({ limit: 100 });
      let filtered = response.data;
      if (filter === 'pending') {
        filtered = filtered.filter((p) => p.status === 'pending');
      } else if (filter === 'approved') {
        filtered = filtered.filter((p) => p.status === 'approved' || p.isPublished);
      } else if (filter === 'rejected') {
        filtered = filtered.filter((p) => p.status === 'rejected');
      }
      setProducts(filtered);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await adminService.approveProduct(id);
      fetchProducts();
    } catch (error) {
      alert('Error approving product: ' + error.message);
    }
  };

  const handleReject = async (id) => {
    const reason = prompt('Enter rejection reason:');
    if (reason) {
      try {
        await adminService.rejectProduct(id, reason);
        fetchProducts();
      } catch (error) {
        alert('Error rejecting product: ' + error.message);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Product Management</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded ${filter === 'all' ? 'bg-primary text-white' : 'bg-gray-200'}`}
          >
            All
          </button>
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
        <div className="text-center py-12 text-gray-600">Loading products...</div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-4 text-gray-700 font-semibold">Product</th>
                <th className="text-left p-4 text-gray-700 font-semibold">Category</th>
                <th className="text-left p-4 text-gray-700 font-semibold">Price</th>
                <th className="text-left p-4 text-gray-700 font-semibold">Stock</th>
                <th className="text-left p-4 text-gray-700 font-semibold">Status</th>
                <th className="text-left p-4 text-gray-700 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id} className="border-b">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.imageUrl}
                        alt={product.title}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div>
                        <p className="font-semibold text-gray-800">{product.title}</p>
                        <p className="text-sm text-gray-600">{product.seller?.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-gray-800">{product.category}</td>
                  <td className="p-4 text-gray-800">₹{product.price}/{product.unit}</td>
                  <td className="p-4 text-gray-800">{product.stock}</td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        product.status === 'approved' || product.isPublished
                          ? 'bg-green-100 text-green-800'
                          : product.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {product.status}
                    </span>
                  </td>
                  <td className="p-4">
                    {product.status === 'pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApprove(product._id)}
                          className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(product._id)}
                          className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                        >
                          Reject
                        </button>
                      </div>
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

export default AdminProducts;

