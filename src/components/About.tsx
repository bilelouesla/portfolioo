import React from 'react';
import { Code, Palette, Zap } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Clean Code",
      description: "Writing maintainable, scalable code with best practices and modern standards."
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: "UI/UX Focus",
      description: "Crafting intuitive interfaces that prioritize user experience and accessibility."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Performance",
      description: "Optimizing applications for speed, efficiency, and exceptional performance."
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-800/50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
              About Me
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
              I'm a dedicated developer with a passion for creating digital solutions that make a difference
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-blue-400">My Story</h3>
              <p className="text-slate-300 mb-6 leading-relaxed">
                With over 5 years of experience in web development, I've had the privilege of working with 
                startups and established companies to bring their digital visions to life. My journey began 
                with curiosity about how websites work, and has evolved into a deep passion for crafting 
                exceptional digital experiences.
              </p>
              <p className="text-slate-300 leading-relaxed">
                I believe in the power of technology to solve real problems and create meaningful connections. 
                Whether it's building a sleek user interface or architecting a robust backend system, 
                I approach each project with dedication, creativity, and attention to detail.
              </p>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600/20 to-orange-600/20 rounded-2xl p-8 backdrop-blur-sm border border-slate-700/50">
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold text-blue-400 mb-2">50+</div>
                    <div className="text-slate-400">Projects</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-orange-400 mb-2">5+</div>
                    <div className="text-slate-400">Years</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-purple-400 mb-2">20+</div>
                    <div className="text-slate-400">Clients</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-green-400 mb-2">99%</div>
                    <div className="text-slate-400">Satisfaction</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => (
              <div 
                key={index}
                className="bg-slate-800/50 p-6 rounded-xl border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 group"
              >
                <div className="text-blue-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {highlight.icon}
                </div>
                <h4 className="text-xl font-semibold mb-3 text-white group-hover:text-blue-400 transition-colors duration-300">
                  {highlight.title}
                </h4>
                <p className="text-slate-400 leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;