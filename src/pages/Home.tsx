import { useEffect } from "react";
import { Hero } from "../components/Hero";
import { ExperienceSection, ProjectsSection, RunSection, SkillsSection } from "../components/sections";
import { profile } from "../data/profile";

export function Home() {
  useEffect(() => {
    document.title = `${profile.name} · Data Science Portfolio`;
  }, []);

  return (
    <div className="animate-fade-in">
      <Hero />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
      <RunSection />
    </div>
  );
}
