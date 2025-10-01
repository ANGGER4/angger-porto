import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/mock';

const Footer = () => {
  const { personal } = portfolioData;
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Brand Section */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-blue-600 bg-clip-text text-transparent">
                {personal.nickname}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Passionate IT enthusiast focused on cybersecurity and continuous learning. 
                Building secure, innovative solutions for the digital world.
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>Made with</span>
                <Heart size={16} className="text-red-500 fill-current" />
                <span>by {personal.nickname}</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Quick Links</h4>
              <ul className="space-y-2">
                {[
                  { name: 'About', href: '#about' },
                  { name: 'Education', href: '#education' },
                  { name: 'Experience', href: '#experience' },
                  { name: 'Skills', href: '#skills' },
                  { name: 'Certificates', href: '#certificates' },
                  { name: 'Contact', href: '#contact' }
                ].map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })}
                      className="text-gray-400 hover:text-blue-400 transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Get In Touch</h4>
              <div className="space-y-2">
                <p className="text-gray-400 text-sm">{personal.email}</p>
                <p className="text-gray-400 text-sm">{personal.phone}</p>
                <p className="text-gray-400 text-sm">{personal.location}</p>
              </div>
              
              {/* Achievement Stats */}
              <div className="mt-6 p-4 bg-black rounded-xl border border-gray-700">
                <h5 className="text-white font-medium mb-3">Portfolio Stats</h5>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold text-blue-400">{portfolioData.certificates.length}</div>
                    <div className="text-xs text-gray-500">Certificates</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-purple-400">{portfolioData.skills.programming.length + portfolioData.skills.editing.length}</div>
                    <div className="text-xs text-gray-500">Skills</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-green-400">{portfolioData.education.length}</div>
                    <div className="text-xs text-gray-500">Education</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © {currentYear} {personal.name}. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Portfolio showcasing my journey in IT and cybersecurity
              </p>
            </div>

            {/* Back to Top Button */}
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-gray-300 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-105"
            >
              <ArrowUp size={16} />
              <span className="text-sm">Back to Top</span>
            </button>
          </div>
        </div>

        {/* Admin Notice */}
        <div className="border-t border-gray-700 py-4">
          <div className="text-center">
            <p className="text-gray-500 text-xs">
              This portfolio features an admin panel for certificate and content management
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;