import { HeroSection } from "@/components/portfolio/hero-section";
import { StatsSection } from "@/components/portfolio/stats-section";
import { AboutSection } from "@/components/portfolio/about-section";
import { SkillsSection } from "@/components/portfolio/skills-section";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import { ContentProtection } from "@/components/content-protection";

export default function DouglasMaiconPortfolio() {
  return (
    <ContentProtection>
      <main className="min-h-screen bg-background text-foreground overflow-hidden protected-content">
        <style>{`
          .outline-text { 
            -webkit-text-stroke: 1.5px currentColor; 
            color: transparent; 
          }
        `}</style>

        <HeroSection />
        <StatsSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </ContentProtection>
  );
}
