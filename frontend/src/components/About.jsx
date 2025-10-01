import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';
import { portfolioData } from '../data/mock';

const About = () => {
  const { personal } = portfolioData;

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image Section */}
          <div className="text-center md:text-left">
            <div className="relative inline-block">
              <div className="w-80 h-80 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-1">
                <div className="w-full h-full bg-gray-800 rounded-2xl flex items-center justify-center">
                  <span className="text-6xl font-bold text-white">
                    {personal.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-500/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-purple-500/20 rounded-full blur-xl"></div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">
                Hello, I'm <span className="text-blue-400">{personal.nickname}</span>
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                {personal.bio}
              </p>
              <p className="text-gray-400 leading-relaxed">
                Currently pursuing excellence in the IT field with a strong focus on cybersecurity. 
                I believe in continuous learning and applying theoretical knowledge to real-world challenges. 
                My journey in technology is driven by curiosity and the desire to create secure, 
                innovative solutions that make a difference.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-white mb-4">Contact Information</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-300">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <Mail size={18} className="text-blue-400" />
                  </div>
                  <span>{personal.email}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                    <Phone size={18} className="text-purple-400" />
                  </div>
                  <span>{personal.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                    <MapPin size={18} className="text-green-400" />
                  </div>
                  <span>{personal.location}</span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-700">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400 mb-1">{portfolioData.certificates.length}+</div>
                <div className="text-gray-400 text-sm">Certificates</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400 mb-1">{portfolioData.skills.programming.length + portfolioData.skills.editing.length}+</div>
                <div className="text-gray-400 text-sm">Skills</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400 mb-1">{portfolioData.experience.length + portfolioData.organizations.length}+</div>
                <div className="text-gray-400 text-sm">Experiences</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;