import React from 'react';
import Hero from '../components/ui/Hero';
import AboutSection from '../components/ui/AboutSection';
import SkillsSection from '../components/ui/SkillsSection';
import ProjectsSection from '../components/ui/ProjectsSection';
import ContactSection from '../components/ui/ContactSection';

const Home = () => {
  return (
    <main>
      <Hero />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
};

export default Home;
