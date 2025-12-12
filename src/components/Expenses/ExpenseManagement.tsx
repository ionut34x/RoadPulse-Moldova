import React, { useState } from 'react';
import { SupabaseClient } from '@supabase/supabase-js';
import { DollarSign, Plus, Calendar, Filter, Download, TrendingUp } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';

interface ExpenseManagementProps {
  supabase: SupabaseClient;
}

const ExpenseManagement: React.FC<ExpenseManagementProps> = ({ supabase }) => {
  const [expenses] = useState([
    {
      id: 1,
      date: '2024-01-15',
      type: 'Combustibil',
      amount: 450.25,
      driver: 'Ion Popescu',
      truck: 'TR-001',
      location: 'Chișinău, Moldova',
      description: 'Alimentare - 320 litri',
      status: 'approved'
    },
    {
      id: 2,
      date: '2024-01-14',
      type: 'Întreținere',
      amount: 1200.00,
      driver: 'Maria Ionescu',
      truck: 'TR-002',
      location: 'București, România',
      description: 'Înlocuire plăcuțe frână',
      status: 'pending'
    },
    {
      id: 3,
      date: '2024-01-14',
      type: 'Taxă drum',
      amount: 45.50,
      driver: 'Andrei Lupu',
      truck: 'TR-003',
      location: 'Diverse',
      description: 'Roviniete și taxă pod',
      status: 'approved'
    },
    {
      id: 4,
      date: '2024-01-13',
      type: 'Masă',
      amount: 32.75,
      driver: 'Ion Popescu',
      truck: 'TR-001',
      location: 'Iași, România',
      description: 'Indemnizație masă șofer',
      status: 'approved'
    }
  ]);

  const [filterType, setFilterType] = useState('all');
  const [dateRange, setDateRange] = useState('week');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'rejected':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Fuel':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400';
      case 'Maintenance':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'Tolls':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400';
      case 'Food':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      default:
        return 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300';
    }
  };

  const filteredExpenses = filterType === 'all' 
    ? expenses 
    : expenses.filter(expense => expense.type.toLowerCase() === filterType.toLowerCase());

  const totalExpenses = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Expense Management</h2>
          <p className="text-slate-600 dark:text-slate-400">Track and manage all fleet expenses</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
          <Plus className="w-5 h-5" />
          <span>Add Expense</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Expenses</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">${totalExpenses.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
              <DollarSign className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-600 dark:text-green-400">+5.2%</span>
            <span className="text-slate-500 dark:text-slate-400 ml-1">from last period</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Fuel Costs</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">
                ${expenses.filter(e => e.type === 'Fuel').reduce((sum, e) => sum + e.amount, 0).toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
              <div className="w-6 h-6 text-orange-600 dark:text-orange-400 text-lg">⛽</div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Maintenance</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">
                ${expenses.filter(e => e.type === 'Maintenance').reduce((sum, e) => sum + e.amount, 0).toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
              <div className="w-6 h-6 text-blue-600 dark:text-blue-400 text-lg">🔧</div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Pending</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">
                {expenses.filter(e => e.status === 'pending').length}
              </p>
            </div>
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-full">
              <div className="w-6 h-6 text-yellow-600 dark:text-yellow-400 text-lg">⏳</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-slate-400" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="fuel">Fuel</option>
                <option value="maintenance">Maintenance</option>
                <option value="tolls">Tolls</option>
                <option value="food">Food</option>
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-slate-400" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </select>
            </div>
          </div>

          <button className="flex items-center space-x-2 px-4 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 rounded-lg transition-colors">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Expenses Table */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Recent Expenses</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 dark:bg-slate-700">
              <tr>
                <th className="text-left py-3 px-6 font-medium text-slate-600 dark:text-slate-300">Date</th>
                <th className="text-left py-3 px-6 font-medium text-slate-600 dark:text-slate-300">Type</th>
                <th className="text-left py-3 px-6 font-medium text-slate-600 dark:text-slate-300">Amount</th>
                <th className="text-left py-3 px-6 font-medium text-slate-600 dark:text-slate-300">Driver/Truck</th>
                <th className="text-left py-3 px-6 font-medium text-slate-600 dark:text-slate-300">Location</th>
                <th className="text-left py-3 px-6 font-medium text-slate-600 dark:text-slate-300">Status</th>
                <th className="text-left py-3 px-6 font-medium text-slate-600 dark:text-slate-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredExpenses.map((expense) => (
                <tr key={expense.id} className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                  <td className="py-4 px-6 text-slate-800 dark:text-white">
                    {new Date(expense.date).toLocaleDateString()}
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 text-sm rounded-full font-medium ${getTypeColor(expense.type)}`}>
                      {expense.type}
                    </span>
                  </td>
                  <td className="py-4 px-6 font-semibold text-slate-800 dark:text-white">
                    ${expense.amount.toFixed(2)}
                  </td>
                  <td className="py-4 px-6">
                    <div>
                      <div className="font-medium text-slate-800 dark:text-white">{expense.driver}</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">{expense.truck}</div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-slate-800 dark:text-white">{expense.location}</td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 text-sm rounded-full font-medium capitalize ${getStatusColor(expense.status)}`}>
                      {expense.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => alert(`Expense Details:\nType: ${expense.type}\nAmount: $${expense.amount}\nDriver: ${expense.driver}\nLocation: ${expense.location}\nDescription: ${expense.description}`)}
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium"
                      >
                        View
                      </button>
                      {expense.status === 'pending' && (
                        <>
                          <button 
                            onClick={() => {
                              const updatedExpenses = expenses.map(e => 
                                e.id === expense.id ? {...e, status: 'approved'} : e
                              );
                              alert('Expense approved successfully!');
                            }}
                            className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 font-medium"
                          >
                            Approve
                          </button>
                          <button 
                            onClick={() => {
                              if (confirm('Are you sure you want to reject this expense?')) {
                                alert('Expense rejected!');
                              }
                            }}
                            className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 font-medium"
                          >
                            Reject
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ExpenseManagement;