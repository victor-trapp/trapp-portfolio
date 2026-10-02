import { Hero } from "@/components/sections/hero";
import { LabPreview } from "@/components/sections/lab-preview";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";

export default function Home() {
  return (
    <div className="flex w-full flex-col">
      <Hero />
      <Skills />
      <LabPreview />
      <Projects />
    </div>
  );
}
