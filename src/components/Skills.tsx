import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "React", level: 95, color: "from-blue-400 to-cyan-400" },
        { name: "TypeScript", level: 90, color: "from-blue-600 to-blue-400" },
        { name: "Tailwind CSS", level: 92, color: "from-teal-400 to-blue-400" },
        { name: "Next.js", level: 88, color: "from-gray-600 to-gray-400" }
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", level: 90, color: "from-green-500 to-green-400" },
        { name: "Python", level: 85, color: "from-yellow-500 to-blue-500" },
        { name: "PostgreSQL", level: 88, color: "from-blue-600 to-indigo-600" },
        { name: "MongoDB", level: 82, color: "from-green-600 to-green-400" }
      ]
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Git", level: 93, color: "from-orange-500 to-red-500" },
        { name: "Docker", level: 80, color: "from-blue-500 to-blue-600" },
        { name: "AWS", level: 78, color: "from-yellow-500 to-orange-500" },
        { name: "Figma", level: 85, color: "from-purple-500 to-pink-500" }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
              Skills & Expertise
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Technologies and tools I use to bring ideas to life
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <div key={categoryIndex} className="bg-slate-800/50 p-8 rounded-xl border border-slate-700/50">
                <h3 className="text-2xl font-semibold mb-8 text-center text-blue-400">
                  {category.title}
                </h3>
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="group">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-slate-300 font-medium group-hover:text-white transition-colors duration-300">
                          {skill.name}
                        </span>
                        <span className="text-slate-400 text-sm">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out group-hover:scale-x-105`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;