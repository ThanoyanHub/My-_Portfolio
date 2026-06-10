import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';

const Hero = () => {
  const typingRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typingRef.current, {
      strings: ['FullStack Developer', 'UI/UX Designer'],
      typeSpeed: 60,
      backSpeed: 40,
      loop: true,
      backDelay: 2000,
    });

    return () => typed.destroy();
  }, []);

  return (
    <header className="min-h-screen flex items-center pt-20 px-6 relative">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center w-full">
        <div className="z-10" data-aos="fade-right">
          <h2 className="text-blue-500 font-bold tracking-widest uppercase mb-4">Available for Projects</h2>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight">
            Premananthan <br /> Thanoyan
          </h1>
          <div className="text-2xl md:text-3xl font-medium mt-4 text-slate-600 dark:text-slate-400 h-12">
            <span ref={typingRef}></span>
          </div>

          <div className="mt-8 flex gap-6 text-2xl">
            <a href="https://github.com/ThanoyanHub" className="hover:text-blue-500 transition-transform hover:-translate-y-1">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/premananthan-thanoyan-b7a907392/" className="hover:text-blue-500 transition-transform hover:-translate-y-1">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://www.instagram.com/thanoyan_1915/?hl=en" className="hover:text-blue-500 transition-transform hover:-translate-y-1">
              <i className="fab fa-instagram"></i>
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a href="/contact" className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:shadow-lg hover:shadow-blue-500/40 transition-all">
              Let's Talk
            </a>
            <a href="/Premananthan_Thanoyan_CV.pdf" download className="px-8 py-4 border-2 border-blue-600 text-blue-600 dark:text-blue-400 rounded-2xl font-bold hover:bg-blue-600/10 transition-all">
              Download CV
            </a>
          </div>
        </div>

        <div className="flex justify-center" data-aos="zoom-in">
          <div className="relative w-72 h-72 md:w-[400px] md:h-[400px]">
            <div className="absolute inset-0 bg-blue-600 rounded-3xl rotate-6 opacity-20 animate-pulse"></div>
            <div className="absolute inset-0 bg-slate-200 dark:bg-slate-800 rounded-3xl overflow-hidden border-4 border-white dark:border-slate-700 shadow-2xl">
              <img src="/pic/portfoli.png" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
