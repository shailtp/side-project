import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { format } from 'date-fns';
import { FaTrash, FaEdit, FaPlus } from 'react-icons/fa';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: '',
    date: format(new Date(), 'yyyy-MM-dd')
  });
  const [editingId, setEditingId] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await axios.get(`${API_URL}/expenses`);
      setExpenses(response.data);
    } catch (error) {
      console.error('Error fetching expenses:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/expenses/${editingId}`, formData);
      } else {
        await axios.post(`${API_URL}/expenses`, formData);
      }
      setFormData({
        description: '',
        amount: '',
        category: '',
        date: format(new Date(), 'yyyy-MM-dd')
      });
      setEditingId(null);
      setIsFormVisible(false);
      fetchExpenses();
    } catch (error) {
      console.error('Error saving expense:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/expenses/${id}`);
      fetchExpenses();
    } catch (error) {
      console.error('Error deleting expense:', error);
    }
  };

  const handleEdit = (expense) => {
    setFormData({
      description: expense.description,
      amount: expense.amount,
      category: expense.category,
      date: format(new Date(expense.date), 'yyyy-MM-dd')
    });
    setEditingId(expense.id);
    setIsFormVisible(true);
  };

  const categories = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Bills', 'Others'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 to-stone-100 py-8 px-4 font-sans">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-stone-800 tracking-tight">
            Personal Finance Tracker
          </h1>
          <button
            onClick={() => setIsFormVisible(!isFormVisible)}
            className="flex items-center gap-2 bg-stone-800 text-white px-4 py-2 rounded-lg hover:bg-stone-700 transition-all shadow-sm"
          >
            <FaPlus className="text-sm" />
            {isFormVisible ? 'Close Form' : 'Add Expense'}
          </button>
        </div>
        
        {/* Expense Form */}
        {isFormVisible && (
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg mb-8 transition-all">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-stone-600">Description</label>
                <input
                  type="text"
                  placeholder="What did you spend on?"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full p-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-stone-600">Amount ($)</label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={(e) => setFormData({...formData, amount: e.target.value})}
                  className="w-full p-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-stone-600">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full p-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent outline-none transition-all bg-white"
                  required
                >
                  <option value="">Select a category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-stone-600">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  className="w-full p-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-6 bg-stone-800 text-white px-6 py-3 rounded-lg hover:bg-stone-700 transition-all shadow-sm w-full md:w-auto"
            >
              {editingId ? 'Update Expense' : 'Add Expense'}
            </button>
          </form>
        )}

        {/* Expenses List */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-stone-50 border-b border-stone-200">
                  <th className="text-left p-4 text-stone-600 font-semibold">Description</th>
                  <th className="text-left p-4 text-stone-600 font-semibold">Amount</th>
                  <th className="text-left p-4 text-stone-600 font-semibold">Category</th>
                  <th className="text-left p-4 text-stone-600 font-semibold">Date</th>
                  <th className="text-left p-4 text-stone-600 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {expenses.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-8 text-stone-500">
                      No expenses recorded yet. Add your first expense!
                    </td>
                  </tr>
                ) : (
                  expenses.map((expense) => (
                    <tr key={expense.id} className="border-b border-stone-100 hover:bg-stone-50 transition-colors">
                      <td className="p-4 text-stone-800">{expense.description}</td>
                      <td className="p-4 text-stone-800">
                        ${parseFloat(expense.amount).toFixed(2)}
                      </td>
                      <td className="p-4">
                        <span className="px-3 py-1 rounded-full text-sm bg-stone-100 text-stone-700">
                          {expense.category}
                        </span>
                      </td>
                      <td className="p-4 text-stone-800">
                        {format(new Date(expense.date), 'MMM dd, yyyy')}
                      </td>
                      <td className="p-4">
                        <div className="flex gap-3">
                          <button
                            onClick={() => handleEdit(expense)}
                            className="text-stone-600 hover:text-stone-800 transition-colors"
                            title="Edit"
                          >
                            <FaEdit size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(expense.id)}
                            className="text-red-600 hover:text-red-800 transition-colors"
                            title="Delete"
                          >
                            <FaTrash size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;