import HeroSection             from "@/components/sections/HeroSection";
import FeaturedProjectsSection from "@/components/sections/FeaturedProjectsSection";
import AboutSection            from "@/components/sections/AboutSection";
import ProjectsSection         from "@/components/sections/ProjectsSection";
import ExperienceSection       from "@/components/sections/ExperienceSection";
import ContactSection          from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProjectsSection />
      <AboutSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
    </>
  );
}
