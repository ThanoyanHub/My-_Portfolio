import React from 'react';

const Footer = () => {
  const socialLinks = [
    { icon: 'fab fa-github', url: 'https://github.com/ThanoyanHub' },
    { icon: 'fab fa-linkedin-in', url: 'https://www.linkedin.com/in/premananthan-thanoyan-b7a907392/' },
    { icon: 'fab fa-instagram', url: 'https://www.instagram.com/thanoyan_1915/?hl=en' },
    { icon: 'fas fa-envelope', url: 'mailto:premananthanthanoyan@email.com' },
  ];

  return (
    <footer className="py-12 border-t dark:border-slate-800 text-center px-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-10 max-w-7xl mx-auto">
        <p className="text-slate-500 font-medium">© 2026 Premananthan Thanoyan. Crafted with Passion.</p>
        <div className="flex flex-wrap justify-center gap-6">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800 hover:text-blue-500 transition-all hover:scale-110"
            >
              <i className={link.icon}></i>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
