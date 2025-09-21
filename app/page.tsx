import { GameNavbar } from "@/components/game-navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { SkillsSection } from "@/components/skills-section"
import { ProjectsSection } from "@/components/projects-section"
import { ContactSection } from "@/components/contact-section"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background scanlines">
      <div
        className="fixed inset-0 opacity-20 bg-repeat"
        style={{
          backgroundImage: `url('/8-bit-pixel-art-forest-trees-pattern-dark-green.jpg')`,
        }}
      />

      <div className="relative z-10">
        <GameNavbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection />
        </main>
      </div>
    </div>
  )
}
