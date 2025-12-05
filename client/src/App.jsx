import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import DynamicPage from './pages/DynamicPage';
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import PageEditor from './pages/admin/PageEditor';

// Layout wrapper for public pages
const PublicLayout = ({ children }) => (
  <>
    <Navbar />
    {children}
    <Footer />
  </>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/service/:slug" element={<PublicLayout><DynamicPage /></PublicLayout>} />
        <Route path="/blog/:slug" element={<PublicLayout><DynamicPage /></PublicLayout>} />

        {/* Admin Routes */}
        <Route path="/admin" element={<Login />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/page/new" element={<PageEditor />} />
        <Route path="/admin/page/edit/:id" element={<PageEditor />} />
      </Routes>
    </Router>
  );
}

export default App;
