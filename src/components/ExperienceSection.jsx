import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { RippleButton } from '@/components/ui/ripple-button';

export default function ExperienceSection({ experiences }) {
  const [expandedId, setExpandedId] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const visibleExperiences = showAll ? experiences : experiences.slice(0, 3);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="experience" className="scroll-mt-12 border-b border-white/10 pb-16 pt-6">
      <div className="text-xs tracking-widest uppercase text-neutral-500 font-mono mb-8">
        <h2>03 / Experience</h2>
      </div>

      {/* Clean Editorial Collapsible List matching Credentials */}
      <ul className="space-y-1">
        {visibleExperiences.map((exp) => {
          const isExpanded = expandedId === exp.id;
          return (
            <li
              key={exp.id}
              className="border-b border-white/5 py-3 transition-colors cursor-pointer group"
              onClick={() => toggleExpand(exp.id)}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="text-sm font-medium text-neutral-200 group-hover:text-white transition-colors">
                    {exp.role}
                  </div>
                  <div className="text-xs text-neutral-400 font-normal">
                    <span>{exp.company}</span>
                    {exp.location && (
                      <span className="text-neutral-500 font-mono"> • {exp.location}</span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 pt-0.5">
                  <span className="text-xs text-neutral-500 font-mono">
                    {exp.period}
                  </span>
                  <button
                    type="button"
                    aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
                    aria-expanded={isExpanded}
                    className="text-neutral-500 group-hover:text-neutral-300 transition-colors cursor-pointer"
                  >
                    <motion.span
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="flex"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </motion.span>
                  </button>
                </div>
              </div>

              {/* Expandable Details */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pt-3 pb-2 space-y-2.5 text-xs text-neutral-300">
                      {exp.description && (
                        <p className="leading-relaxed font-normal text-neutral-400">
                          {exp.description}
                        </p>
                      )}
                      {exp.highlights && exp.highlights.length > 0 && (
                        <ul className="space-y-1 text-neutral-400 pl-2 border-l border-white/10 my-2">
                          {exp.highlights.map((h, hIdx) => (
                            <li key={hIdx}>• {h}</li>
                          ))}
                        </ul>
                      )}
                      {exp.tags && exp.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {exp.tags.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2 py-0.5 rounded bg-white/5 text-[11px] font-mono text-neutral-400"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      {experiences.length > 3 && (
        <div className="pt-8 flex justify-center">
          <RippleButton
            type="button"
            rippleColor="#a8c7fa"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex px-4 py-2 rounded-full text-xs font-mono text-neutral-300 hover:text-white bg-[#1e1f20] hover:bg-[#282a2c] border border-white/10 hover:border-white/20 transition-all duration-150 shadow-sm group"
          >
            <span className="inline-flex items-center gap-2">
              <span>{showAll ? 'See less' : 'See more'}</span>
              {showAll ? (
                <ChevronUp className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition-colors" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition-colors" />
              )}
            </span>
          </RippleButton>
        </div>
      )}
    </section>
  );
}
