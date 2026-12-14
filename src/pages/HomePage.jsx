import Header from '../components/Header';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import StatsOverviewSection from '../components/sections/StatsOverviewSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import SkillsSection from '../components/sections/SkillsSection';
import ContactSection from '../components/sections/ContactSection';
import FooterDashboard from '../components/FooterDashboard';

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="w-full relative z-10 space-y-0">
        <HeroSection />
        <StatsOverviewSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <FooterDashboard />
    </>
  );
}
