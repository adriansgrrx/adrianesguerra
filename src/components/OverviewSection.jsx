import React from 'react';
import {
  ArrowRight,
  Mail,
  Award,
  GraduationCap,
  Brain,
  Code2,
  Cpu,
  Trophy,
  Sparkles,
  FolderGit2,
} from 'lucide-react';
import { RippleButton } from '@/components/ui/ripple-button';

const iconMap = {
  Award,
  GraduationCap,
  Brain,
  Code2,
  Cpu,
  Trophy,
  Sparkles,
  FolderGit2,
};

function renderStatIcon(iconName, id) {
  if (iconName && iconMap[iconName]) {
    const IconComponent = iconMap[iconName];
    return <IconComponent className="w-4 h-4 shrink-0" />;
  }

  switch (id) {
    case 'award':
      return <Award className="w-4 h-4 shrink-0" />;
    case 'gwa':
      return <GraduationCap className="w-4 h-4 shrink-0" />;
    case 'ai-projects':
      return <Brain className="w-4 h-4 shrink-0" />;
    case 'projects':
      return <Code2 className="w-4 h-4 shrink-0" />;
    default:
      return <Sparkles className="w-4 h-4 shrink-0" />;
  }
}

export default function OverviewSection({ profile, onNavigate }) {
  const stats = profile?.hero?.stats || [];

  return (
    <section id="overview" className="scroll-mt-12 border-b border-white/10 pb-12 pt-6">
      {/* <div className="text-xs tracking-widest uppercase text-neutral-500 font-mono mb-8">
        <span>00 / OVERVIEW</span>
      </div> */}

      {/* Hero Layout: Side-by-side avatar, name, and short description on both mobile and desktop */}
      <div className="flex flex-row items-start gap-3.5 sm:gap-6 md:gap-8">
        {/* Avatar */}
        <div className="relative shrink-0">
          <img
            src={profile.hero.avatar}
            alt={`${profile.fullName}, ${profile.roleTitle}`}
            width={256}
            height={256}
            fetchPriority="high"
            decoding="async"
            className="w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-2xl object-cover border border-white/15 bg-[#1e1f20]"
          />
        </div>

        {/* Hero Narrative */}
        <div className="space-y-1 sm:space-y-2 flex-1 min-w-0">
          <h1 className="text-xl sm:text-3xl md:text-4xl font-medium text-white tracking-tight leading-tight">
            {profile.fullName}
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-neutral-300 leading-relaxed font-normal">
            {profile.hero.tagline}
          </p>
        </div>
      </div>

      {/* Action Triggers - standard sizing aligned to start */}
      <div className="flex flex-wrap items-center justify-start gap-2.5 sm:gap-3 pt-4 sm:pt-6">
        <RippleButton
          type="button"
          onClick={() => onNavigate('projects')}
          rippleColor="#0a315b"
          className="inline-flex px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full border-0 bg-[#a8c7fa] hover:bg-[#d3e2ff] text-[#0a315b] font-medium text-xs sm:text-sm transition-colors"
        >
          <span className="inline-flex items-center justify-center gap-1.5 sm:gap-2">
            <span>View Projects</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          </span>
        </RippleButton>

        <RippleButton
          type="button"
          onClick={() => onNavigate('contact')}
          rippleColor="#a8c7fa"
          className="inline-flex px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#1e1f20] hover:bg-[#282a2c] border border-white/10 text-white text-xs sm:text-sm font-medium transition-colors"
        >
          <span className="inline-flex items-center justify-center gap-1.5 sm:gap-2">
            <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-neutral-300 shrink-0" />
            <span>Get in Touch</span>
          </span>
        </RippleButton>
      </div>

      {/* Dynamic Divider-Separated Stats Bar */}
      {stats.length > 0 && (
        <div className="flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-white/10 pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-white/10">
          {stats.map((stat, idx) => {
            const accentColor = stat.accent || (idx % 2 === 0 ? '#a8c7fa' : '#d0bcff');

            return (
              <div
                key={stat.id || idx}
                className="flex-1 min-w-0 text-left space-y-1.5 py-4 first:pt-0 last:pb-0 sm:py-0 sm:px-6 first:sm:pl-0 last:sm:pr-0"
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="font-mono text-base sm:text-lg font-semibold tracking-tight flex items-center gap-1.5"
                    style={{ color: accentColor }}
                  >
                    {renderStatIcon(stat.icon, stat.id)}
                    <span className="truncate">{stat.value}</span>
                  </div>
                </div>

                <div className="text-xs text-neutral-200 font-medium leading-tight">
                  {stat.label}
                </div>

                {stat.detail && (
                  <div className="text-[11px] text-neutral-400 font-mono leading-tight">
                    {stat.detail}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
