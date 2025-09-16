import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 py-12 border-t border-slate-800">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent mb-4">
                Portfolio
              </div>
              <p className="text-slate-400 leading-relaxed">
                Passionate developer creating digital experiences that make a difference. 
                Let's build something amazing together.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
              <div className="space-y-2">
                {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                    className="block text-slate-400 hover:text-blue-400 transition-colors duration-300"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Connect</h4>
              <div className="flex space-x-4 mb-4">
                <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors duration-300 transform hover:scale-110">
                  <Github size={24} />
                </a>
                <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors duration-300 transform hover:scale-110">
                  <Linkedin size={24} />
                </a>
                <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors duration-300 transform hover:scale-110">
                  <Mail size={24} />
                </a>
              </div>
              <button
                onClick={scrollToTop}
                className="bg-slate-800 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors duration-300"
              >
                Back to Top
              </button>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-slate-400 text-sm mb-4 md:mb-0">
              © {currentYear} Portfolio. All rights reserved.
            </div>
            <div className="flex items-center text-slate-400 text-sm">
              Made with <Heart className="w-4 h-4 text-red-500 mx-1" /> and passion
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;