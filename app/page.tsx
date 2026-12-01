import HeroSection from "./components/hero/HeroSection";
import AboutSection from "./components/about/AboutSection";
import SkillsSection from "./components/skills/SkillsSection";

export default function Home() {
  return (
    <main className="w-full">
      <HeroSection />
      <AboutSection />
      <SkillsSection />

      {/* Projects section — placeholder anchor for the hero CTA */}
      <section id="projects" className="min-h-screen bg-black" />
    </main>
  );
}
