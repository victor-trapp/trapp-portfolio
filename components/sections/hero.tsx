import { HeroContent } from "@/components/ui/hero-content";

export const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden pb-10">
      {/*
        Planet limb. A huge ellipse whose top edge catches the light, so the
        hero ends on a horizon and the portrait stands on it.
      */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[calc(100%-9rem)] h-[120vw] w-[240vw] -translate-x-1/2 rounded-[50%] border-t border-ion/40 bg-[radial-gradient(ellipse_at_50%_0%,hsl(var(--nebula)/0.18),hsl(var(--void))_40%)] shadow-[0_-20px_80px_-10px_hsl(var(--ion)/0.25)] lg:w-[180vw]"
      />
      <HeroContent />
    </section>
  );
};
