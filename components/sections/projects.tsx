import { FlagshipProject, ManifestRow } from "@/components/ui/project-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { PROJECTS } from "@/data";

export const Projects = () => {
  const flagship = PROJECTS.find((project) => project.featured);
  const manifest = PROJECTS.filter((project) => project !== flagship);

  return (
    <section
      id="projects"
      className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-8 md:pb-32 md:pt-12"
    >
      <SectionHeading index="03" label="Projects" title="Things I've built">
        <p>
          Hands-on projects from my home lab, covering infrastructure automation, Kubernetes, Linux
          and Go. Each one includes the implementation, the decisions behind it and what I learned.
        </p>
      </SectionHeading>

      {flagship && (
        <Reveal className="mt-12">
          <FlagshipProject {...flagship} />
        </Reveal>
      )}

      <div className="mt-14">
        <div className="telemetry hidden grid-cols-[4rem_1fr_17rem] gap-x-8 border-b border-edge/60 px-4 pb-3 text-[0.65rem] md:grid">
          <span>No.</span>
          <span>Project</span>
          <span className="text-right">status</span>
        </div>

        {manifest.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.04}>
            <ManifestRow {...project} index={index + 2} />
          </Reveal>
        ))}
      </div>
    </section>
  );
};
