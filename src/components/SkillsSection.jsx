import React from 'react';
import {
  Layers,
  Webhook,
  Upload,
  Cloud,
  Workflow,
  RefreshCw,
  Code2,
} from 'lucide-react';

const lucideIconMap = {
  Layers,
  Webhook,
  Upload,
  Cloud,
  Workflow,
  RefreshCw,
};

function SkillIcon({ skill }) {
  if (skill.slug) {
    const src = `https://cdn.simpleicons.org/${skill.slug}`;
    return (
      <span
        aria-hidden="true"
        className="inline-block h-3.5 w-3.5 shrink-0 bg-current opacity-75 group-hover/skill:opacity-100 group-hover/skill:text-[#a8c7fa] transition-colors"
        style={{
          maskImage: `url("${src}")`,
          WebkitMaskImage: `url("${src}")`,
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          maskPosition: 'center',
          WebkitMaskPosition: 'center',
          maskSize: 'contain',
          WebkitMaskSize: 'contain',
        }}
      />
    );
  }

  const FallbackIcon = (skill.icon && lucideIconMap[skill.icon]) || Code2;
  return (
    <FallbackIcon
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0 opacity-75 group-hover/skill:opacity-100 group-hover/skill:text-[#a8c7fa] transition-colors"
    />
  );
}

export default function SkillsSection({ skillCategories }) {
  return (
    <section id="skills" className="scroll-mt-12 border-b border-white/10 pb-16 pt-6">
      <div className="text-xs tracking-widest uppercase text-neutral-500 font-mono mb-10">
        <h2>02 / Technical Stack & Skills</h2>
      </div>

      {/* Structured Software Development Stack Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
        {skillCategories.map((cat) => (
          <div key={cat.id} className="space-y-3">
            <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider flex items-center justify-between">
              <span>{cat.name}</span>
              <span className="text-neutral-500 text-[11px] font-mono">{cat.skills.length}</span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {cat.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="group/skill inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 border border-white/5 text-xs font-mono text-neutral-300 hover:text-white hover:border-white/15 transition-colors"
                >
                  <SkillIcon skill={skill} />
                  <span>{skill.name}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
