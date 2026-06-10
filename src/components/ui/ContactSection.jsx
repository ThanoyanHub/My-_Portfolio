import React from 'react';

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-4 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="relative p-8 md:p-16 rounded-[3rem] bg-gradient-to-br from-blue-600 to-indigo-900 text-white shadow-2xl overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-cyan-400/20 rounded-full blur-3xl"></div>
          <div className="relative z-10 text-center">
            <h2 className="text-4xl md:text-6xl font-black mb-8" data-aos="fade-up">Ready to start your next big idea?</h2>
            <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="100">
              Whether you have a question or just want to say hi, my inbox is always open.
            </p>
            <div className="flex flex-col md:flex-row justify-center items-center gap-6" data-aos="zoom-in">
              <a
                href="mailto:premananthanthanoyan@gmail.com"
                className="w-full md:w-auto px-10 py-5 bg-white text-blue-600 rounded-full font-black text-lg hover:scale-105 transition-transform flex items-center justify-center gap-3"
              >
                <i className="fas fa-paper-plane"></i> Send an Email
              </a>
              <a
                href="https://www.linkedin.com/in/premananthan-thanoyan-b7a907392/"
                className="w-full md:w-auto px-10 py-5 border-2 border-white/50 hover:border-white rounded-full font-black text-lg transition-all flex items-center justify-center gap-3"
              >
                <i className="fab fa-linkedin-in"></i> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
