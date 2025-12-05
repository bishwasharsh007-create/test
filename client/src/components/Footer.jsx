import React from 'react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Digital<span className="text-neon-purple">Marketer</span></h3>
            <p className="text-gray-400">Transforming brands with Vibe Coding and full-stack digital marketing strategies.</p>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-4 text-neon-blue">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>SEO Optimization</li>
              <li>Web Design</li>
              <li>Google Ads</li>
              <li>Vibe Coding</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-4 text-neon-green">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#about" className="hover:text-white">About Me</a></li>
              <li><a href="#portfolio" className="hover:text-white">Portfolio</a></li>
              <li><a href="#testimonials" className="hover:text-white">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Github /></a>
              <a href="mailto:hello@example.com" className="text-gray-400 hover:text-white transition-colors"><Mail /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Digital Marketer. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
