import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, ArrowLeft } from 'lucide-react';

const PageEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    content: '',
    meta_title: '',
    meta_description: '',
    type: 'other'
  });

  useEffect(() => {
    if (isEditing) {
      const fetchPage = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/pages`);
            // Finding by ID locally since API endpoint for single page is by slug, but we have ID here.
            // Or I should add getById endpoint. For simplicity, filtering here or I could fetch by slug if I had it.
            // Actually, my pages route has GET /:slug. I should add GET /id or just filter from all.
            // Let's filter from all for now to save backend changes, or just fetch all.
            // Wait, GET /pages returns all.
            const page = res.data.find(p => p._id === id);
            if (page) setFormData(page);
        } catch (err) {
            console.error(err);
        }
      };
      fetchPage();
    }
  }, [id, isEditing]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleContentChange = (value) => {
    setFormData({ ...formData, content: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    try {
      if (isEditing) {
        await axios.put(`http://localhost:5000/api/pages/${id}`, formData, { headers });
      } else {
        await axios.post('http://localhost:5000/api/pages', formData, { headers });
      }
      navigate('/admin/dashboard');
    } catch (err) {
      alert('Error saving page');
    }
  };

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{'list': 'ordered'}, {'list': 'bullet'}, {'indent': '-1'}, {'indent': '+1'}],
      ['link', 'image'],
      ['clean']
    ],
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <div className="container mx-auto max-w-4xl">
        <div className="flex items-center gap-4 mb-8">
            <button onClick={() => navigate('/admin/dashboard')} className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700">
                <ArrowLeft size={20} />
            </button>
            <h1 className="text-3xl font-bold">{isEditing ? 'Edit Page' : 'Create New Page'}</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label className="block text-gray-400 mb-2">Page Title</label>
                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-purple"
                    required
                />
            </div>
            <div>
                <label className="block text-gray-400 mb-2">Slug (URL)</label>
                <input
                    type="text"
                    name="slug"
                    value={formData.slug}
                    onChange={handleChange}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-purple"
                    required
                />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div>
                <label className="block text-gray-400 mb-2">Meta Title</label>
                <input
                    type="text"
                    name="meta_title"
                    value={formData.meta_title}
                    onChange={handleChange}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-purple"
                />
            </div>
            <div>
                <label className="block text-gray-400 mb-2">Category</label>
                <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-purple"
                >
                    <option value="service">Service</option>
                    <option value="blog">Blog</option>
                    <option value="other">Other</option>
                </select>
            </div>
          </div>

          <div>
            <label className="block text-gray-400 mb-2">Meta Description</label>
            <textarea
                name="meta_description"
                value={formData.meta_description}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-purple"
                rows="2"
            />
          </div>

          <div>
            <label className="block text-gray-400 mb-2">Content</label>
            <div className="bg-white text-black rounded-lg overflow-hidden">
                <ReactQuill
                    theme="snow"
                    value={formData.content}
                    onChange={handleContentChange}
                    modules={modules}
                    className="h-64 mb-12" // mb-12 to account for toolbar height
                />
            </div>
          </div>

          <div className="pt-4">
            <button
                type="submit"
                className="bg-neon-purple hover:bg-purple-600 text-white font-bold py-3 px-8 rounded-lg transition-all flex items-center gap-2"
            >
                <Save size={20} /> Save Page
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PageEditor;
