import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Trash2, Edit, Plus, CheckCircle, XCircle, Users, Home } from 'lucide-react';

export const Admin: React.FC = () => {
  const { user, properties, deleteProperty } = useAppContext();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'properties' | 'users'>('properties');
  
  // Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPriceModal, setShowPriceModal] = useState<string | null>(null);
  const [newPrice, setNewPrice] = useState('');

  // Mock Users
  const [mockUsers, setMockUsers] = useState([
    { id: '1', name: 'Admin User', email: 'admin@apnaghar.pk', role: 'admin', status: 'active' },
    { id: '2', name: 'John Doe', email: 'john@example.com', role: 'user', status: 'active' },
    { id: '3', name: 'Jane Smith', email: 'jane@example.com', role: 'agent', status: 'pending' },
  ]);

  // Mock Property Status
  const [propertyStatus, setPropertyStatus] = useState<Record<string, string>>(
    properties.reduce((acc, p) => ({ ...acc, [p.id]: 'approved' }), {})
  );

  const handleApproveProperty = (id: string) => {
    setPropertyStatus(prev => ({ ...prev, [id]: 'approved' }));
  };

  const handleRejectProperty = (id: string) => {
    setPropertyStatus(prev => ({ ...prev, [id]: 'rejected' }));
  };

  const handleUpdatePrice = (id: string) => {
    // In a real app, this would update the context/backend
    alert(`Price updated to Rs ${newPrice} for property ${id}`);
    setShowPriceModal(null);
    setNewPrice('');
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h2>
        <p className="text-gray-600 mb-4">You do not have administrator privileges.</p>
        <button onClick={() => navigate('/')} className="bg-blue-600 text-white px-6 py-2 rounded-md">Return Home</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Admin Control Panel</h1>
          {activeTab === 'properties' && (
            <button 
              onClick={() => setShowAddModal(true)}
              className="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 hover:bg-green-700"
            >
              <Plus className="h-4 w-4" /> Add New Property
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-6 border-b border-gray-200">
          <button 
            onClick={() => setActiveTab('properties')}
            className={`pb-4 px-2 text-sm font-medium flex items-center gap-2 border-b-2 transition-colors ${activeTab === 'properties' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
          >
            <Home className="h-4 w-4" /> Manage Properties
          </button>
          <button 
            onClick={() => setActiveTab('users')}
            className={`pb-4 px-2 text-sm font-medium flex items-center gap-2 border-b-2 transition-colors ${activeTab === 'users' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
          >
            <Users className="h-4 w-4" /> Manage Users
          </button>
        </div>

        {activeTab === 'properties' ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3">ID</th>
                    <th className="px-6 py-3">Title</th>
                    <th className="px-6 py-3">Type</th>
                    <th className="px-6 py-3">Price</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {properties.map((property) => (
                    <tr key={property.id} className="bg-white border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium text-gray-900">{property.id}</td>
                      <td className="px-6 py-4">{property.title}</td>
                      <td className="px-6 py-4">
                        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                          {property.type}
                        </span>
                      </td>
                      <td className="px-6 py-4">Rs {property.price.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        {propertyStatus[property.id] === 'approved' ? (
                          <span className="text-green-600 flex items-center gap-1"><CheckCircle className="h-4 w-4"/> Approved</span>
                        ) : propertyStatus[property.id] === 'rejected' ? (
                          <span className="text-red-600 flex items-center gap-1"><XCircle className="h-4 w-4"/> Rejected</span>
                        ) : (
                          <span className="text-yellow-600">Pending</span>
                        )}
                      </td>
                      <td className="px-6 py-4 flex gap-3 items-center">
                        {propertyStatus[property.id] !== 'approved' && (
                          <button onClick={() => handleApproveProperty(property.id)} className="text-green-600 hover:text-green-900 text-xs font-bold">Approve</button>
                        )}
                        {propertyStatus[property.id] !== 'rejected' && (
                          <button onClick={() => handleRejectProperty(property.id)} className="text-red-600 hover:text-red-900 text-xs font-bold">Reject</button>
                        )}
                        <button onClick={() => setShowPriceModal(property.id)} className="text-blue-600 hover:text-blue-900" title="Update Price">
                          <Edit className="h-5 w-5" />
                        </button>
                        <button 
                          onClick={() => deleteProperty(property.id)}
                          className="text-red-600 hover:text-red-900" 
                          title="Delete"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3">Name</th>
                    <th className="px-6 py-3">Email</th>
                    <th className="px-6 py-3">Role</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockUsers.map((u) => (
                    <tr key={u.id} className="bg-white border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium text-gray-900">{u.name}</td>
                      <td className="px-6 py-4">{u.email}</td>
                      <td className="px-6 py-4 capitalize">{u.role}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${u.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                          {u.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 flex gap-3 items-center">
                        {u.status === 'pending' && (
                          <button onClick={() => setMockUsers(mockUsers.map(mu => mu.id === u.id ? {...mu, status: 'active'} : mu))} className="text-green-600 hover:text-green-900 text-xs font-bold">Approve</button>
                        )}
                        <button className="text-red-600 hover:text-red-900" title="Delete User">
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Update Price Modal */}
        {showPriceModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-xl w-full max-w-md">
              <h3 className="text-xl font-bold mb-4">Update Property Price</h3>
              <input 
                type="number" 
                placeholder="New Price (Rs)" 
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md mb-4"
              />
              <div className="flex justify-end gap-2">
                <button onClick={() => setShowPriceModal(null)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md">Cancel</button>
                <button onClick={() => handleUpdatePrice(showPriceModal)} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save</button>
              </div>
            </div>
          </div>
        )}

        {/* Add Property Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <h3 className="text-xl font-bold mb-4">Add New Property</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <input type="text" placeholder="Title" className="w-full px-4 py-2 border border-gray-300 rounded-md col-span-2" />
                <select className="w-full px-4 py-2 border border-gray-300 rounded-md">
                  <option>House</option>
                  <option>Plot</option>
                  <option>Rent</option>
                </select>
                <input type="number" placeholder="Price (Rs)" className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                <input type="text" placeholder="City" className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                <input type="text" placeholder="Area/Size (e.g. 5 Marla)" className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                <textarea placeholder="Description" rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-md col-span-2"></textarea>
              </div>
              <div className="flex justify-end gap-2">
                <button onClick={() => setShowAddModal(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md">Cancel</button>
                <button onClick={() => { alert('Property added successfully!'); setShowAddModal(false); }} className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Add Property</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
