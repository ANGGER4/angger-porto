import React from 'react';
import { Code, Palette, Star } from 'lucide-react';
import { portfolioData } from '../data/mock';

const Skills = () => {
  const { skills } = portfolioData;

  const SkillBar = ({ skill }) => (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-white font-medium">{skill.name}</span>
        <span className="text-blue-400 font-semibold">{skill.level}%</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-2">
        <div 
          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${skill.level}%` }}
        ></div>
      </div>
      <span className="text-gray-400 text-sm mt-1 inline-block">{skill.category}</span>
    </div>
  );

  const SkillCategory = ({ title, skills, icon, gradient }) => (
    <div className="bg-black border border-gray-700 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10">
      <div className="flex items-center gap-4 mb-8">
        <div className={`w-14 h-14 bg-gradient-to-br ${gradient} rounded-2xl flex items-center justify-center text-white`}>
          {icon}
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white">{title}</h3>
          <p className="text-gray-400">{skills.length} Skills</p>
        </div>
      </div>
      
      <div className="space-y-6">
        {skills.map((skill, index) => (
          <SkillBar key={index} skill={skill} />
        ))}
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            My <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Technical and creative skills I've developed through learning and practical experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <SkillCategory 
            title="Programming Skills"
            skills={skills.programming}
            icon={<Code size={28} />}
            gradient="from-blue-500 to-purple-600"
          />
          
          <SkillCategory 
            title="Design & Editing"
            skills={skills.editing}
            icon={<Palette size={28} />}
            gradient="from-purple-500 to-pink-600"
          />
        </div>

        {/* Skills Overview */}
        <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              Skills <span className="text-blue-400">Overview</span>
            </h3>
            <p className="text-gray-400">
              A comprehensive view of my technical competencies
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...skills.programming, ...skills.editing].map((skill, index) => (
              <div key={index} className="text-center">
                <div className="relative w-20 h-20 mx-auto mb-4">
                  <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      className="text-gray-700"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray={`${2.51 * skill.level} 251.2`}
                      className="text-blue-500"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{skill.level}%</span>
                  </div>
                </div>
                <h4 className="text-white font-semibold mb-1">{skill.name}</h4>
                <p className="text-gray-400 text-sm">{skill.category}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Expertise Areas */}
        <div className="mt-16">
          <h3 className="text-3xl font-bold text-white text-center mb-8">
            Areas of <span className="text-purple-400">Expertise</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-6 text-center">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Code size={24} className="text-white" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2">Frontend Development</h4>
              <p className="text-gray-400">
                HTML, CSS, JavaScript expertise with modern web technologies
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-2xl p-6 text-center">
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Palette size={24} className="text-white" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2">Creative Design</h4>
              <p className="text-gray-400">
                Visual design and video editing with professional tools
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-500/10 to-blue-500/10 border border-green-500/20 rounded-2xl p-6 text-center">
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Star size={24} className="text-white" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2">Problem Solving</h4>
              <p className="text-gray-400">
                Analytical thinking and creative solution development
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;