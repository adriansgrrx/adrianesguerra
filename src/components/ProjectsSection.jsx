import React from 'react';
import RadialCarousel from '@/components/shadcn-studio/carousel/carousel-12';

export default function ProjectsSection({ projects }) {
  return (
    <section id="projects" className="scroll-mt-12 border-b border-white/10 pb-16 pt-6">
      <div className="mb-6 text-xs tracking-widest uppercase text-neutral-500 font-mono">
        <h2>01 / Projects</h2>
      </div>

      <div className="-mx-4 sm:mx-0">
        <RadialCarousel projects={projects} />
      </div>
    </section>
  );
}
