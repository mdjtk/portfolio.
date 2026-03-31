import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { ProjectsSection } from "@/components/sections/projects";
import { SkillsSection } from "@/components/sections/skills";
import { BlogPreviewSection, Footer } from "@/components/sections/blog-preview";
import { GithubActivity } from "@/components/sections/github-activity";
import { FloatingNavbar } from "@/components/ui/floating-navbar";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col bg-white dark:bg-[#030303]">
      <FloatingNavbar />

      <HeroSection />
      <AboutSection />
      <GithubActivity />
      <ProjectsSection />
      <SkillsSection />
      <BlogPreviewSection />
      <Footer />
    </main>
  );
}
