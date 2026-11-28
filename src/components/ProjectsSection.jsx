import React, { useState } from 'react';
import { RippleButton } from '@/components/ui/ripple-button';
import RadialCarousel from '@/components/shadcn-studio/carousel/carousel-12';

export default function ProjectsSection({ projects, projectTypes, onSelectProject }) {
  const [selectedType, setSelectedType] = useState('All');

  const filteredProjects = selectedType === 'All'
    ? projects
    : projects.filter((p) => p.type === selectedType);

  return (
    <section id="projects" className="scroll-mt-12 border-b border-white/10 pb-16 pt-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="text-xs tracking-widest uppercase text-neutral-500 font-mono">
          <h2>01 / Selected Work & Projects</h2>
        </div>

        {/* Filter Pills: inlined on sm and up, wrapping or scrollable on mobile */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5">
          {projectTypes.map((type) => (
            <RippleButton
              key={type}
              type="button"
              rippleColor="#a8c7fa"
              onClick={() => setSelectedType(type)}
              className={`inline-flex px-3 py-1 rounded-full border-0 text-xs font-mono transition-colors duration-150 whitespace-nowrap shrink-0 ${
                selectedType === type
                  ? 'bg-[#282a2c] text-[#a8c7fa] font-medium'
                  : 'bg-transparent text-neutral-400 hover:text-white hover:bg-[#1e1f20]'
              }`}
            >
              {type}
            </RippleButton>
          ))}
        </div>
      </div>

      <RadialCarousel
        projects={filteredProjects}
        onSelectProject={onSelectProject}
      />
    </section>
  );
}
