import React from 'react';

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6 relative bg-slate-900/30">
      <div className="absolute right-0 top-0 w-96 h-96 opacity-10 blur-3xl rounded-full bg-blue-500"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-4xl font-black mb-16 text-center" data-aos="fade-up">About Me</h2>
        <div className="grid md:grid-cols-[1fr,1.5fr] gap-12 items-center">
          <div className="p-4 glass-effect rounded-[2rem] border border-slate-800" data-aos="fade-right">
            <img src="/pic/Untitled design.png" alt="Tech Setup" className="rounded-[1.5rem] w-full h-80 object-cover" />
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-slate-300" data-aos="fade-left">
            <p className="font-bold text-slate-100 text-2xl">Bridging Creativity & Code.</p>
            <p>
              I am Premananthan Thanoyan, a dedicated Fullstack Developer passionate about turning complex
              problems into elegant, scalable digital solutions. With a focus on clean code and robust user
              experience, I manage the complete software development lifecycle, from conceptualizing dynamic
              frontends to engineering stable backends.
            </p>
            <p>
              I continuously explore new technologies, combining a solid analytical foundation with a creative
              approach to design and architecture. My goal is to build applications that are not only
              functional but visually compelling and future-proof.
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <span className="px-5 py-2 bg-slate-800 rounded-full border border-slate-700 text-sm font-medium">Remote Based</span>
              <span className="px-5 py-2 bg-slate-800 rounded-full border border-slate-700 text-sm font-medium">0+ Years Exp.</span>
              <span className="px-5 py-2 bg-slate-800 rounded-full border border-slate-700 text-sm font-medium">Problem Solver</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
