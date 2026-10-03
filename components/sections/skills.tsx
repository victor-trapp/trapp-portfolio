import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SKILL_GROUPS } from "@/data";

export const Skills = () => {
  return (
    <section id="skills" className="relative mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
      <SectionHeading index="01" label="Tools & technologies" title="What I'm working with">
        <p>
          My projects build on a foundation in Linux, networking and troubleshooting. These are the
          tools I&apos;m using to explore infrastructure automation, application delivery and
          platform engineering.
        </p>
      </SectionHeading>

      {/* gap-px over a border-coloured backdrop draws hairlines between cells. */}
      <div className="mt-12 grid grid-cols-1 gap-px border border-edge/60 bg-edge/60 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, index) => (
          <Reveal
            key={group.title}
            delay={index * 0.05}
            className="group relative flex flex-col bg-void p-6 transition-colors duration-300 hover:bg-surface"
          >
            <span
              aria-hidden
              className="hud pointer-events-none absolute inset-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <p className="telemetry text-[0.65rem]">
              <span className="text-ion">SYS-{String(index + 1).padStart(2, "0")}</span>
            </p>
            <h3 className="mt-3 font-display text-step-1 font-semibold text-ink">{group.title}</h3>
            <p className="mt-2 text-step--1 leading-relaxed text-ink-faint">{group.blurb}</p>

            <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-6">
              {group.skills.map(({ name, icon: Icon }) => (
                <li
                  key={name}
                  className="inline-flex items-center gap-1.5 font-mono text-[0.75rem] text-ink-muted transition-colors group-hover:text-ink"
                >
                  <Icon aria-hidden className="h-3.5 w-3.5 shrink-0 text-ion/80" />
                  {name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
