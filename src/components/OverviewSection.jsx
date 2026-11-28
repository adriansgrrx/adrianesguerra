import React from 'react';
import {
  Award,
  GraduationCap,
  Brain,
  Code2,
  Cpu,
  Trophy,
  Sparkles,
  FolderGit2,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, FacebookIcon } from './Icons';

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

export default function OverviewSection({ profile }) {
  const stats = profile?.hero?.stats || [];
  const summary = profile?.about?.summary || profile?.about?.paragraphs?.[0];
  const socialLinks = [
    {
      id: 'github',
      label: 'GitHub',
      href: profile?.socials?.find((s) => s.id === 'github')?.href || 'https://github.com/adriansgrrx',
      Icon: GithubIcon,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href:
        profile?.socials?.find((s) => s.id === 'linkedin')?.href ||
        'https://www.linkedin.com/in/adrian-esguerra-44a899189/',
      Icon: LinkedinIcon,
    },
    {
      id: 'facebook',
      label: 'Facebook',
      href: profile?.socials?.find((s) => s.id === 'facebook')?.href || 'https://www.facebook.com/',
      Icon: FacebookIcon,
    },
  ];

  return (
    <section id="home" className="scroll-mt-12 border-b border-white/10 pb-12 pt-4 sm:pt-6">
      {/* First Row: Full-width transparent avatar on mobile, tall side-by-side avatar + short bio on desktop */}
      <div className="flex flex-col sm:flex-row items-start gap-5 sm:gap-7 md:gap-8">
        {/* Avatar */}
        <div className="relative w-full sm:w-auto shrink-0">
          <img
            src={profile.hero.avatar}
            alt={`${profile.fullName}, ${profile.roleTitle}`}
            width={500}
            height={500}
            fetchPriority="high"
            decoding="async"
            className="w-full aspect-square sm:w-48 sm:h-48 md:w-56 md:h-56 object-contain"
          />
        </div>

        {/* Hero Narrative + Summarized About Description + Social Links */}
        <div className="space-y-6 flex-1 min-w-0">
          <h1 className="text-4xl sm:text-3xl md:text-4xl font-medium text-white tracking-tight leading-tight">
            {profile.fullName}
          </h1>

          {summary && (
            <p className="text-sm sm:text-[15px] text-neutral-300 leading-relaxed font-normal">
              {summary}
            </p>
          )}

          {/* Social Links */}
          <div className="flex flex-wrap items-center justify-start gap-5 pt-2">
            {socialLinks.map(({ id, label, href, Icon }) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono text-neutral-300 hover:text-[#a8c7fa] underline underline-offset-4 decoration-white/30 hover:decoration-[#a8c7fa] transition-colors"
                aria-label={label}
              >
                <Icon className="w-3.5 h-3.5 text-[#a8c7fa] shrink-0" />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic Divider-Separated Stats Bar */}
      {stats.length > 0 && (
        <div className="flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-white/10 pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-white/10">
          {stats.map((stat, idx) => {
            const accentClass =
              stat.accent === '#d0bcff' || (!stat.accent && idx % 2 !== 0)
                ? 'text-[#d0bcff]'
                : 'text-[#a8c7fa]';

            return (
              <div
                key={stat.id || idx}
                className="flex-1 min-w-0 text-left space-y-1.5 py-4 first:pt-0 last:pb-0 sm:py-0 sm:px-6 first:sm:pl-0 last:sm:pr-0"
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`font-mono text-base sm:text-lg font-semibold tracking-tight flex items-center gap-1.5 ${accentClass}`}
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
