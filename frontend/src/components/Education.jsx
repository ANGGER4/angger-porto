import React from 'react';
import { GraduationCap, Calendar, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/mock';

const Education = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            My <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            My educational journey that shaped my foundation in technology and personal development
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-blue-500 h-full hidden md:block"></div>

          <div className="space-y-12">
            {education.map((edu, index) => (
              <div key={edu.id} className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Timeline Dot */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-4 border-black z-10"></div>

                {/* Content */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'}`}>
                  <div className="bg-gray-900 rounded-2xl p-8 border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 transform hover:scale-105">
                    {/* Institution Header */}
                    <div className="flex items-center gap-3 mb-4 md:justify-end">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                        <GraduationCap size={24} className="text-white" />
                      </div>
                      <div className="flex items-center gap-2 text-green-400">
                        <CheckCircle size={16} />
                        <span className="text-sm font-medium">{edu.status}</span>
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-2">
                      {edu.institution}
                    </h3>
                    
                    <p className="text-lg text-blue-400 font-semibold mb-3">
                      {edu.degree}
                    </p>

                    <div className="flex items-center gap-2 text-gray-400 mb-4 md:justify-end">
                      <Calendar size={16} />
                      <span>{edu.period}</span>
                    </div>

                    <p className="text-gray-300 leading-relaxed">
                      {edu.description}
                    </p>

                    {/* Decorative element */}
                    <div className="mt-6 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-20"></div>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block w-5/12"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gray-800/50 rounded-full border border-gray-700">
            <GraduationCap size={20} className="text-blue-400" />
            <span className="text-gray-300">Continuous Learning Journey</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;