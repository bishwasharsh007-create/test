import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const DynamicPage = () => {
  const { slug } = useParams();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPage = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/pages/${slug}`);
        setPage(res.data);

        // Update document title and meta tags
        document.title = res.data.meta_title || res.data.title;
        let metaDesc = document.querySelector("meta[name='description']");
        if (!metaDesc) {
            metaDesc = document.createElement('meta');
            metaDesc.name = "description";
            document.head.appendChild(metaDesc);
        }
        metaDesc.content = res.data.meta_description || "";

      } catch (err) {
        setError('Page not found');
      } finally {
        setLoading(false);
      }
    };

    fetchPage();
  }, [slug]);

  if (loading) return <div className="min-h-screen pt-24 text-center text-white">Loading...</div>;
  if (error) return <div className="min-h-screen pt-24 text-center text-red-500 text-2xl">{error}</div>;
  if (!page) return null;

  return (
    <div className="min-h-screen pt-24 bg-slate-900 text-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center text-neon-purple">{page.title}</h1>
        <div
            className="prose prose-invert prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: page.content }}
        />
      </div>
    </div>
  );
};

export default DynamicPage;
