import React from 'react';
import { projects } from '../../data/projects';

const ProjectCard = ({ project }) => (
  <div className="group relative bg-slate-800 p-4 rounded-[2rem] overflow-hidden shadow-xl transition-all hover:scale-[1.02]" data-aos="fade-up">
    <div className={`h-64 bg-gradient-to-br ${project.gradient} rounded-[1.5rem] flex items-center justify-center text-white mb-6 relative overflow-hidden`}>
      <i className="fas fa-code text-6xl opacity-20"></i>
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center">
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-slate-900 px-6 py-2 rounded-full font-bold opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0"
        >
          View Project
        </a>
      </div>
    </div>
    <h4 className="text-2xl font-black mb-2">{project.title}</h4>
    <p className="text-slate-500 mb-4">{project.tech}</p>
    <p className="text-slate-400 text-sm mb-4">{project.description}</p>
  </div>
);

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h3 className="text-4xl font-black mb-12">Projects</h3>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map(p => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
