import React, { useState } from 'react';
import { Award, Calendar, ExternalLink, Filter } from 'lucide-react';
import { portfolioData } from '../data/mock';

const Certificates = () => {
  const { certificates } = portfolioData;
  const [activeFilter, setActiveFilter] = useState('All');
  
  const categories = ['All', ...new Set(certificates.map(cert => cert.category))];
  
  const filteredCertificates = activeFilter === 'All' 
    ? certificates 
    : certificates.filter(cert => cert.category === activeFilter);

  const getCategoryColor = (category) => {
    const colors = {
      'Leadership': 'from-yellow-500 to-orange-500',
      'Programming': 'from-blue-500 to-purple-500',
      'Security': 'from-red-500 to-pink-500',
      'Default': 'from-gray-500 to-gray-600'
    };
    return colors[category] || colors['Default'];
  };

  const getCategoryBadgeColor = (category) => {
    const colors = {
      'Leadership': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      'Programming': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'Security': 'bg-red-500/20 text-red-400 border-red-500/30'
    };
    return colors[category] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  };

  return (
    <section id="certificates" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            My <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Certificates</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Professional certifications and achievements that validate my skills and knowledge
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <div className="flex items-center gap-2 text-gray-400 mr-4">
            <Filter size={18} />
            <span className="font-medium">Filter by:</span>
          </div>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 border ${
                activeFilter === category
                  ? 'bg-blue-500 text-white border-blue-500 shadow-lg shadow-blue-500/25'
                  : 'bg-gray-800 text-gray-300 border-gray-600 hover:border-blue-500/50 hover:text-blue-400'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCertificates.map((certificate, index) => (
            <div
              key={certificate.id}
              className="bg-black border border-gray-700 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 transform hover:scale-105"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Certificate Image */}
              <div className="relative h-48 bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${getCategoryColor(certificate.category)} opacity-20`}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Award size={64} className="text-white/50" />
                </div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getCategoryBadgeColor(certificate.category)}`}>
                    {certificate.category}
                  </span>
                </div>

                {/* View Button */}
                <div className="absolute top-4 right-4">
                  <button className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-blue-500 transition-colors duration-200">
                    <ExternalLink size={16} />
                  </button>
                </div>
              </div>

              {/* Certificate Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
                  {certificate.title}
                </h3>
                
                <p className="text-blue-400 font-semibold mb-3">
                  {certificate.issuer}
                </p>

                <div className="flex items-center gap-2 text-gray-400 mb-4">
                  <Calendar size={16} />
                  <span className="text-sm">{certificate.date}</span>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  {certificate.description}
                </p>

                {/* Action Button */}
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:shadow-lg hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
                  <Award size={18} />
                  View Certificate
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredCertificates.length === 0 && (
          <div className="text-center py-16">
            <Award size={64} className="text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No certificates found</h3>
            <p className="text-gray-500">Try selecting a different category filter.</p>
          </div>
        )}

        {/* Achievement Summary */}
        <div className="mt-16 bg-black border border-gray-700 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              Achievement <span className="text-blue-400">Summary</span>
            </h3>
            <p className="text-gray-400">
              My certification journey in numbers
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award size={32} className="text-white" />
              </div>
              <div className="text-3xl font-bold text-blue-400 mb-1">{certificates.length}</div>
              <div className="text-gray-400 text-sm">Total Certificates</div>
            </div>

            {categories.slice(1).map((category) => (
              <div key={category} className="text-center">
                <div className={`w-16 h-16 bg-gradient-to-br ${getCategoryColor(category)} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <Award size={32} className="text-white" />
                </div>
                <div className="text-3xl font-bold text-purple-400 mb-1">
                  {certificates.filter(cert => cert.category === category).length}
                </div>
                <div className="text-gray-400 text-sm">{category}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;