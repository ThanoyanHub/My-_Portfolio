import React from 'react';

const SkillCard = ({ icon, color, label }) => (
  <div className="skill-card group flex flex-col items-center justify-center p-6 bg-slate-800 rounded-2xl border border-slate-700 transition-all hover:scale-105 hover:shadow-xl hover:border-blue-500">
    <i className={`${icon} ${color} text-4xl mb-3`}></i>
    <p className="font-bold">{label}</p>
  </div>
);

const SkillsSection = () => {
  const currentStack = [
    { icon: 'fab fa-html5', color: 'text-orange-500', label: 'HTML5' },
    { icon: 'fab fa-css3-alt', color: 'text-blue-500', label: 'CSS3' },
    { icon: 'fab fa-python', color: 'text-yellow-500', label: 'Python' },
    { icon: 'fas fa-database', color: 'text-green-500', label: 'MongoDB' },
    { icon: 'fab fa-figma', color: 'text-purple-500', label: 'Figma' },
    { icon: 'fas fa-wind', color: 'text-cyan-400', label: 'Tailwind' },
    { icon: 'fab fa-git-alt', color: 'text-orange-600', label: 'Git' },
    { icon: 'fas fa-server', color: 'text-blue-600', label: 'MySQL' },
    { icon: 'fab fa-node-js', color: 'text-green-600', label: 'Node.js' },

  ];

  const learningStack = [
    { icon: 'fab fa-react', color: 'text-blue-400', label: 'React' },
    { icon: 'fab fa-bootstrap', color: 'text-purple-600', label: 'Bootstrap' },
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-24">
          <div data-aos="fade-up">
            <h3 className="text-3xl font-black mb-10 border-l-4 border-blue-500 pl-4 uppercase">Current Stack</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {currentStack.map((skill, idx) => (
                <SkillCard key={idx} {...skill} />
              ))}
            </div>
          </div>
          <div data-aos="fade-up">
            <h3 className="text-3xl font-black mb-10 border-l-4 border-purple-500 pl-4 uppercase">Currently Learning</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {learningStack.map((skill, idx) => (
                <SkillCard key={idx} {...skill} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
