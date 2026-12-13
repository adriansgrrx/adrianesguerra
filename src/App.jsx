import React, { useState, useEffect, useCallback, useRef } from 'react';
import { flushSync } from 'react-dom';
import { MotionConfig } from 'motion/react';
import Sidebar from './components/Sidebar';
import MobileNavbar from './components/MobileNavbar';
import OverviewSection from './components/OverviewSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import AchievementsSection from './components/AchievementsSection';
import ContactSection from './components/ContactSection';
import SectionReveal from './components/SectionReveal';
import { ProgressiveBlur } from '@/components/ui/progressive-blur';
import { DotPattern } from '@/components/ui/dot-pattern';
import { FlickeringGrid } from '@/components/ui/flickering-grid';

import {
  profileData,
  projectsData,
  skillCategories,
  experiencesData,
  achievementsData,
  achievementTypes,
} from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showTopBlur, setShowTopBlur] = useState(false);
  const [theme, setTheme] = useState('system');

  // Hydrate saved theme preference on client mount
  useEffect(() => {
    const saved = window.localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark' || saved === 'system') {
      setTheme(saved);
    }
  }, []);

  const applyThemeClass = useCallback((targetTheme) => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const resolved = targetTheme === 'system' ? (mediaQuery.matches ? 'dark' : 'light') : targetTheme;
    const root = document.documentElement;
    root.classList.toggle('dark', resolved === 'dark');
    root.classList.toggle('light', resolved === 'light');
    root.style.colorScheme = resolved;

    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', resolved === 'dark' ? '#131314' : '#fafafa');
    }
  }, []);

  // Apply resolved theme class to <html> and listen for OS changes in 'system' mode
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => applyThemeClass(theme);

    sync();
    window.localStorage.setItem('theme', theme);

    if (theme === 'system') {
      mediaQuery.addEventListener('change', sync);
      return () => mediaQuery.removeEventListener('change', sync);
    }
  }, [theme, applyThemeClass]);

  const handleThemeChange = useCallback(
    (nextTheme, event) => {
      if (nextTheme === theme) return;

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const supportsViewTransition = typeof document.startViewTransition === 'function';

      if (!supportsViewTransition || prefersReducedMotion) {
        const root = document.documentElement;
        root.classList.add('theme-transitioning');
        setTheme(nextTheme);
        applyThemeClass(nextTheme);
        window.setTimeout(() => root.classList.remove('theme-transitioning'), 280);
        return;
      }

      const rect = event?.currentTarget?.getBoundingClientRect?.();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
      const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = document.startViewTransition(() => {
        flushSync(() => {
          setTheme(nextTheme);
        });
        applyThemeClass(nextTheme);
      });

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 460,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      });
    },
    [theme, applyThemeClass]
  );

  // Scrollspy to update active section and top progressive blur visibility
  const scrollSpyRef = useRef(null);
  scrollSpyRef.current = () => {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    setShowTopBlur(scrollY > 16);

    const sectionIds = ['home', 'projects', 'skills', 'experience', 'achievements', 'contact'];
    const maxScroll = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight
    );
    const viewportHeight = window.innerHeight;

    const contactEl = document.getElementById('contact');
    const contactRect = contactEl?.getBoundingClientRect();
    const contactInView =
      contactRect &&
      contactRect.top <= viewportHeight * 0.5 &&
      contactRect.bottom > 0;
    const nearBottom = viewportHeight + Math.ceil(scrollY) >= maxScroll - 120;

    if (nearBottom || contactInView) {
      setActiveSection('contact');
      return;
    }

    const triggerOffset = Math.min(280, Math.max(160, viewportHeight * 0.3));
    const scrollPosition = scrollY + triggerOffset;

    for (let i = sectionIds.length - 1; i >= 0; i--) {
      const id = sectionIds[i];
      const element = document.getElementById(id);
      if (element) {
        const top = element.getBoundingClientRect().top + scrollY;
        if (scrollPosition >= top) {
          setActiveSection(id);
          break;
        }
      }
    }
  };

  useEffect(() => {
    const onScroll = () => scrollSpyRef.current?.();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleNavigate = (id) => {
    setActiveSection(id);
    if (id === 'home' || id === 'overview') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative min-h-screen bg-[#131314] text-[#e5e2e3] font-sans antialiased">
      {/* Viewport-pinned DotPattern background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <DotPattern
          width={22}
          height={22}
          cx={1}
          cy={1}
          cr={1}
          className="text-white/[0.09]"
        />
      </div>

      {/* Mobile Sticky Header */}
      <MobileNavbar
        profile={profileData}
        onNavigate={handleNavigate}
        theme={theme}
        onThemeChange={handleThemeChange}
      />

      {/* Split-Screen Shell: Fixed 20% Sidebar, 80% Main Canvas */}
      <div className="relative z-10 flex min-h-screen w-full">
        {/* Left Fixed Sidebar (20% width on Desktop, hidden on mobile) */}
        <Sidebar
          profile={profileData}
          activeSection={activeSection}
          onNavigate={handleNavigate}
          theme={theme}
          onThemeChange={handleThemeChange}
        />

        {/* Right Scrollable Editorial Content Canvas (80% portion on Desktop, centered container with large margins) */}
        <main className="relative flex-1 w-full lg:pl-[260px] xl:pl-[280px] min-h-screen py-10 sm:py-16 px-4 sm:px-10 lg:px-12 flex justify-center">
          <div className="w-full max-w-[760px] space-y-14 sm:space-y-20">
            <SectionReveal immediate>
              <OverviewSection profile={profileData} onNavigate={handleNavigate} />
            </SectionReveal>
            <SectionReveal>
              <ProjectsSection projects={projectsData} />
            </SectionReveal>
            <SectionReveal>
              <SkillsSection skillCategories={skillCategories} />
            </SectionReveal>
            <SectionReveal>
              <ExperienceSection experiences={experiencesData} />
            </SectionReveal>
            <SectionReveal>
              <AchievementsSection
                achievements={achievementsData}
                achievementTypes={achievementTypes}
              />
            </SectionReveal>
            <SectionReveal>
              <ContactSection
                contact={profileData.contact}
                socials={profileData.socials}
              />
            </SectionReveal>
            <footer
              aria-label="Footer"
              className="!mt-4 sm:!mt-6 relative h-44 sm:h-56 w-full overflow-hidden"
            >
              <FlickeringGrid
                className="absolute inset-0 size-full"
                squareSize={4}
                gridGap={6}
                color="#a8c7fa"
                maxOpacity={0.35}
                flickerChance={0.12}
              />
            </footer>
          </div>
        </main>
      </div>

      {/* Viewport-pinned Progressive Blur scoped to the scrollable main canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-14 lg:top-0 lg:left-[260px] xl:left-[280px] bottom-0 z-20"
      >
        <ProgressiveBlur
          position="top"
          height="72px"
          className={`transition-opacity duration-200 ${showTopBlur ? 'opacity-100' : 'opacity-0'}`}
        />
        <ProgressiveBlur position="bottom" height="96px" />
      </div>
    </div>
    </MotionConfig>
  );
}
