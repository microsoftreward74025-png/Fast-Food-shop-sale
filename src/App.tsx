import { useState } from 'react';
import type { ProjectItem } from './data/studioData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SelectedWork } from './components/SelectedWork';
import { ServicesSection } from './components/ServicesSection';
import { StudioSection } from './components/StudioSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [preferredProjectType, setPreferredProjectType] = useState<string | undefined>(
    undefined
  );

  function scrollToContact(projectType?: string) {
    if (projectType) {
      setPreferredProjectType(projectType);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#141413]">
      <Header onStartProject={() => scrollToContact()} />

      <main>
        <HeroSection onStartProject={() => scrollToContact()} />
        <SelectedWork onSelectProject={(project) => setSelectedProject(project)} />
        <ServicesSection />
        <StudioSection />
        <ContactSection preferredProjectType={preferredProjectType} />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={(category) => {
          setSelectedProject(null);
          scrollToContact(category);
        }}
      />
    </div>
  );
}
