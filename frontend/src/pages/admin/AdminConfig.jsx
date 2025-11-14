import { useState, useEffect } from 'react';
import { useConfigStore } from '../../store/configStore';
import configService from '../../services/config.service';

const AdminConfig = () => {
  const { config, fetchConfig, updateConfig } = useConfigStore();
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [editValue, setEditValue] = useState('');

  useEffect(() => {
    fetchConfig().finally(() => setLoading(false));
  }, [fetchConfig]);

  const handleEdit = (key, value) => {
    setEditing(key);
    setEditValue(JSON.stringify(value, null, 2));
  };

  const handleSave = async (key) => {
    try {
      const parsedValue = JSON.parse(editValue);
      await updateConfig(key, parsedValue);
      setEditing(null);
    } catch (error) {
      alert('Invalid JSON: ' + error.message);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading configuration...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Platform Configuration</h1>

      <div className="bg-white rounded-lg shadow p-6 space-y-6">
        {Object.entries(config || {}).map(([key, value]) => (
          <div key={key} className="border-b pb-4">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-lg">{key}</h3>
              {editing !== key && (
                <button
                  onClick={() => handleEdit(key, value)}
                  className="bg-primary text-white px-4 py-1 rounded text-sm hover:bg-primary-dark"
                >
                  Edit
                </button>
              )}
            </div>
            {editing === key ? (
              <div>
                <textarea
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="w-full border rounded p-2 font-mono text-sm"
                  rows={10}
                />
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => handleSave(key)}
                    className="bg-green-600 text-white px-4 py-1 rounded text-sm hover:bg-green-700"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditing(null)}
                    className="bg-gray-600 text-white px-4 py-1 rounded text-sm hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <pre className="bg-gray-50 p-4 rounded text-sm overflow-x-auto">
                {JSON.stringify(value, null, 2)}
              </pre>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminConfig;

