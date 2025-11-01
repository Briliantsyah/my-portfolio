import React from 'react';
import { Code, Server, Database, Wrench } from 'lucide-react';
import { skills } from '../mock';

const Skills = () => {
  const categories = [
    {
      title: 'FRONTEND',
      icon: Code,
      skills: skills.frontend,
      color: 'cyan'
    },
    {
      title: 'BACKEND',
      icon: Server,
      skills: skills.backend,
      color: 'blue'
    },
    {
      title: 'DATABASE & DEVOPS',
      icon: Database,
      skills: skills.devops,
      color: 'teal'
    }
  ];

  const getLevelColor = (level) => {
    switch (level) {
      case 'Advanced':
        return 'bg-cyan-500';
      case 'Intermediate':
        return 'bg-blue-500';
      case 'Beginner':
        return 'bg-gray-500';
      default:
        return 'bg-gray-400';
    }
  };

  const getLevelWidth = (level) => {
    switch (level) {
      case 'Advanced':
        return 'w-full';
      case 'Intermediate':
        return 'w-3/4';
      case 'Beginner':
        return 'w-1/2';
      default:
        return 'w-1/3';
    }
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Tech <span className="text-cyan-500 dark:text-cyan-400">Stack</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Teknologi dan tools yang saya kuasai untuk membangun aplikasi web modern
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((category, idx) => {
            const IconComponent = category.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-[#1a1a1a] rounded-2xl p-8 border border-gray-200 dark:border-gray-800 hover:border-cyan-500 dark:hover:border-cyan-500 transition-all duration-300 hover:shadow-xl"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-cyan-500/10 rounded-lg">
                    <IconComponent className="w-6 h-6 text-cyan-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIdx) => (
                    <div key={skillIdx} className="group">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-700 dark:text-gray-300 font-medium">
                          {skill.name}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                          {skill.level}
                        </span>
                      </div>
                      {/* Progress Bar */}
                      <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${getLevelColor(skill.level)} ${getLevelWidth(
                            skill.level
                          )} rounded-full transition-all duration-500 group-hover:opacity-80`}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-cyan-50 dark:bg-cyan-900/20 px-6 py-3 rounded-full">
            <Wrench className="w-5 h-5 text-cyan-500" />
            <p className="text-gray-700 dark:text-gray-300">
              Terus belajar teknologi baru dan best practices dalam development
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;