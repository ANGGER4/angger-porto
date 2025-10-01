import React from 'react';
import { Briefcase, Users, Calendar, Award } from 'lucide-react';
import { portfolioData } from '../data/mock';

const Experience = () => {
  const { experience, organizations } = portfolioData;
  const allExperiences = [
    ...experience.map(exp => ({ ...exp, type: 'work' })),
    ...organizations.map(org => ({ ...org, type: 'organization', company: org.name }))
  ];

  const getIcon = (type) => {
    return type === 'work' ? <Briefcase size={24} /> : <Users size={24} />;
  };

  const getGradient = (type) => {
    return type === 'work' ? 'from-blue-500 to-purple-600' : 'from-purple-500 to-pink-600';
  };

  return (
    <section id="experience" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            My <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Professional and organizational experiences that have shaped my skills and character
          </p>
        </div>

        <div className="space-y-8">
          {allExperiences.map((exp, index) => (
            <div key={exp.id} className="relative">
              {/* Experience Card */}
              <div className="bg-black border border-gray-700 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 transform hover:scale-[1.02]">
                <div className="flex flex-col md:flex-row gap-8">
                  {/* Icon and Type */}
                  <div className="flex-shrink-0">
                    <div className={`w-16 h-16 bg-gradient-to-br ${getGradient(exp.type)} rounded-2xl flex items-center justify-center text-white mb-4`}>
                      {getIcon(exp.type)}
                    </div>
                    <div className="text-center">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        exp.type === 'work' 
                          ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
                          : 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                      }`}>
                        {exp.type === 'work' ? 'Work Experience' : 'Organization'}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">
                          {exp.position}
                        </h3>
                        <p className="text-xl text-blue-400 font-semibold">
                          {exp.company}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400 mt-2 md:mt-0">
                        <Calendar size={16} />
                        <span className="font-medium">{exp.period}</span>
                      </div>
                    </div>

                    <p className="text-gray-300 leading-relaxed mb-6">
                      {exp.description}
                    </p>

                    {/* Achievements */}
                    {exp.achievements && exp.achievements.length > 0 && (
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                          <Award size={18} className="text-yellow-400" />
                          Key Achievements
                        </h4>
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start gap-3 text-gray-300">
                              <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                {/* Decorative bottom border */}
                <div className={`mt-8 h-1 bg-gradient-to-r ${getGradient(exp.type)} rounded-full opacity-20`}></div>
              </div>

              {/* Connection line for multiple items */}
              {index < allExperiences.length - 1 && (
                <div className="flex justify-center py-4">
                  <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full opacity-30"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-black border border-gray-700 rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Briefcase size={24} className="text-white" />
            </div>
            <div className="text-2xl font-bold text-blue-400 mb-1">{experience.length}</div>
            <div className="text-gray-400">Work Experience</div>
          </div>
          
          <div className="bg-black border border-gray-700 rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Users size={24} className="text-white" />
            </div>
            <div className="text-2xl font-bold text-purple-400 mb-1">{organizations.length}</div>
            <div className="text-gray-400">Organizations</div>
          </div>
          
          <div className="bg-black border border-gray-700 rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Award size={24} className="text-white" />
            </div>
            <div className="text-2xl font-bold text-green-400 mb-1">
              {allExperiences.reduce((total, exp) => total + (exp.achievements?.length || 0), 0)}
            </div>
            <div className="text-gray-400">Total Achievements</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;