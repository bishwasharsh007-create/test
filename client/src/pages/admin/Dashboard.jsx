import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, LogOut } from 'lucide-react';

const Dashboard = () => {
  const [pages, setPages] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPages = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/pages');
            setPages(res.data);
        } catch (error) {
            console.error(error);
        }
    };
    fetchPages();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this page?')) return;
    try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:5000/api/pages/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        setPages(pages.filter(p => p._id !== id));
    } catch (error) {
        alert('Failed to delete page');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin <span className="text-neon-blue">Dashboard</span></h1>
          <div className="flex gap-4">
            <button onClick={handleLogout} className="flex items-center gap-2 text-gray-400 hover:text-white">
                <LogOut size={20} /> Logout
            </button>
            <Link to="/admin/page/new" className="bg-neon-green text-slate-900 font-bold px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-400">
                <Plus size={20} /> Create Page
            </Link>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-700 text-gray-300">
              <tr>
                <th className="p-4">Title</th>
                <th className="p-4">Slug</th>
                <th className="p-4">Type</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {pages.map(page => (
                <tr key={page._id} className="hover:bg-slate-700/50">
                  <td className="p-4 font-medium">{page.title}</td>
                  <td className="p-4 text-gray-400">/{page.slug}</td>
                  <td className="p-4"><span className="bg-slate-700 px-2 py-1 rounded text-xs uppercase">{page.type}</span></td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-3">
                      <Link to={`/admin/page/edit/${page._id}`} className="text-blue-400 hover:text-blue-300">
                        <Edit size={18} />
                      </Link>
                      <button onClick={() => handleDelete(page._id)} className="text-red-400 hover:text-red-300">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {pages.length === 0 && (
                <tr>
                    <td colSpan="4" className="p-8 text-center text-gray-500">No pages found. Create one to get started.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
