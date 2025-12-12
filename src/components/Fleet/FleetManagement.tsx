import React, { useState, useEffect } from 'react';
import { SupabaseClient } from '@supabase/supabase-js';
import { Truck, Plus, CreditCard as Edit, Trash2, MapPin, Fuel, AlertTriangle, CheckCircle } from 'lucide-react';
import LiveMap from '../Maps/LiveMap';
import { supabase } from '../../lib/supabaseClient';

interface FleetManagementProps {
  supabase: SupabaseClient;
}

const FleetManagement: React.FC<FleetManagementProps> = ({ supabase }) => {
  const [trucks, setTrucks] = useState([
    {
      id: 1,
      number: 'TR-001',
      make: 'Volvo',
      model: 'FH16',
      year: 2022,
      vin: 'YV2A22C5XMA123456',
      driver: 'Ion Popescu',
      status: 'active',
      location: 'Chișinău, Moldova',
      mileage: 245680,
      fuelLevel: 75,
      lastMaintenance: '2024-01-10',
      nextMaintenance: '2024-02-10'
    },
    {
      id: 2,
      number: 'TR-002',
      make: 'Mercedes-Benz',
      model: 'Actros',
      year: 2023,
      vin: 'WDB96341234567890',
      driver: 'Maria Ionescu',
      status: 'maintenance',
      location: 'București, România',
      mileage: 189340,
      fuelLevel: 45,
      lastMaintenance: '2024-01-05',
      nextMaintenance: '2024-02-05'
    },
    {
      id: 3,
      number: 'TR-003',
      make: 'Scania',
      model: 'R500',
      year: 2021,
      vin: 'YS2R6X40005987654',
      driver: 'Andrei Lupu',
      status: 'active',
      location: 'Cluj-Napoca, România',
      mileage: 298750,
      fuelLevel: 85,
      lastMaintenance: '2023-12-28',
      nextMaintenance: '2024-01-28'
    }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTruck, setEditingTruck] = useState(null);
  const [newTruck, setNewTruck] = useState({
    number: '',
    make: '',
    model: '',
    year: new Date().getFullYear(),
    vin: '',
    driver: ''
  });

  const handleAddTruck = () => {
    if (!newTruck.number || !newTruck.make || !newTruck.model || !newTruck.driver) {
      alert('Please fill all required fields');
      return;
    }
    const truck = {
      id: trucks.length + 1,
      ...newTruck,
      status: 'active',
      location: 'Depot',
      mileage: 0,
      fuelLevel: 100,
      lastMaintenance: new Date().toISOString().split('T')[0],
      nextMaintenance: new Date(Date.now() + 30*24*60*60*1000).toISOString().split('T')[0]
    };
    setTrucks([...trucks, truck]);
    setNewTruck({ number: '', make: '', model: '', year: new Date().getFullYear(), vin: '', driver: '' });
    setShowAddModal(false);
    alert('Truck added successfully!');
  };

  const handleDeleteTruck = (id) => {
    if (confirm('Are you sure you want to delete this truck?')) {
      setTrucks(trucks.filter(truck => truck.id !== id));
      alert('Truck deleted successfully!');
    }
  };

  const handleEditTruck = (truck) => {
    setEditingTruck(truck);
  };

  const handleUpdateTruck = () => {
    setTrucks(trucks.map(truck => 
      truck.id === editingTruck.id ? editingTruck : truck
    ));
    setEditingTruck(null);
    alert('Truck updated successfully!');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'maintenance':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      case 'idle':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      default:
        return 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'maintenance':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      default:
        return <Truck className="w-4 h-4 text-slate-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Fleet Management</h2>
          <p className="text-slate-600 dark:text-slate-400">Manage your truck fleet and monitor vehicle status</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Add Truck</span>
        </button>
      </div>

      {/* Fleet Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Trucks</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{trucks.length}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
              <Truck className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Active</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">
                {trucks.filter(t => t.status === 'active').length}
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Maintenance</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">
                {trucks.filter(t => t.status === 'maintenance').length}
              </p>
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-full">
              <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg Fuel</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">
                {Math.round(trucks.reduce((acc, t) => acc + t.fuelLevel, 0) / trucks.length)}%
              </p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
              <Fuel className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Trucks Table */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Fleet Vehicles</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 dark:bg-slate-700">
              <tr>
                <th className="text-left py-3 px-6 font-medium text-slate-600 dark:text-slate-300">Truck</th>
                <th className="text-left py-3 px-6 font-medium text-slate-600 dark:text-slate-300">Driver</th>
                <th className="text-left py-3 px-6 font-medium text-slate-600 dark:text-slate-300">Status</th>
                <th className="text-left py-3 px-6 font-medium text-slate-600 dark:text-slate-300">Location</th>
                <th className="text-left py-3 px-6 font-medium text-slate-600 dark:text-slate-300">Fuel</th>
                <th className="text-left py-3 px-6 font-medium text-slate-600 dark:text-slate-300">Mileage</th>
                <th className="text-left py-3 px-6 font-medium text-slate-600 dark:text-slate-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {trucks.map((truck) => (
                <tr key={truck.id} className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                  <td className="py-4 px-6">
                    <div>
                      <div className="font-medium text-slate-800 dark:text-white">{truck.number}</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        {truck.year} {truck.make} {truck.model}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">{truck.driver[0]}</span>
                      </div>
                      <span className="text-slate-800 dark:text-white">{truck.driver}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(truck.status)}
                      <span className={`px-2 py-1 text-xs rounded-full font-medium capitalize ${getStatusColor(truck.status)}`}>
                        {truck.status}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-800 dark:text-white">{truck.location}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${
                            truck.fuelLevel > 50 ? 'bg-green-500' : truck.fuelLevel > 25 ? 'bg-orange-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${truck.fuelLevel}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-slate-600 dark:text-slate-400">{truck.fuelLevel}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-slate-800 dark:text-white">
                    {truck.mileage.toLocaleString()} mi
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => handleEditTruck(truck)}
                        className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteTruck(truck.id)}
                        className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Fleet Map */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Fleet Locations</h3>
        <LiveMap height="400px" trucks={trucks} />
      </div>

      {/* Add Truck Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 w-full max-w-md mx-4 shadow-2xl border border-slate-200 dark:border-slate-700">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Add New Truck</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Truck Number (e.g., TR-004)"
                value={newTruck.number}
                onChange={(e) => setNewTruck({ ...newTruck, number: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Make (e.g., Freightliner)"
                value={newTruck.make}
                onChange={(e) => setNewTruck({ ...newTruck, make: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Model (e.g., Cascadia)"
                value={newTruck.model}
                onChange={(e) => setNewTruck({ ...newTruck, model: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="number"
                placeholder="Year"
                value={newTruck.year}
                onChange={(e) => setNewTruck({ ...newTruck, year: parseInt(e.target.value) })}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="VIN Number"
                value={newTruck.vin}
                onChange={(e) => setNewTruck({ ...newTruck, vin: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Driver Name"
                value={newTruck.driver}
                onChange={(e) => setNewTruck({ ...newTruck, driver: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-6 py-3 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddTruck}
                className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              >
                Add Truck
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Truck Modal */}
      {editingTruck && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 w-full max-w-md mx-4 shadow-2xl border border-slate-200 dark:border-slate-700">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Edit Truck</h3>
            <div className="space-y-4">
              <input
                type="text"
                value={editingTruck.number}
                onChange={(e) => setEditingTruck({ ...editingTruck, number: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                value={editingTruck.driver}
                onChange={(e) => setEditingTruck({ ...editingTruck, driver: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <select
                value={editingTruck.status}
                onChange={(e) => setEditingTruck({ ...editingTruck, status: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="active">Active</option>
                <option value="maintenance">Maintenance</option>
                <option value="idle">Idle</option>
              </select>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setEditingTruck(null)}
                className="flex-1 px-6 py-3 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateTruck}
                className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FleetManagement;