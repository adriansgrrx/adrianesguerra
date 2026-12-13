import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './Icons';

export default function ContactSection({ contact, socials = [] }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const socialItems = [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@adriansgrrx',
      href: socials.find((s) => s.id === 'github')?.href || 'https://github.com/adriansgrrx',
      Icon: GithubIcon,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'Adrian Esguerra',
      href:
        socials.find((s) => s.id === 'linkedin')?.href ||
        'https://www.linkedin.com/in/adrian-esguerra-44a899189/',
      Icon: LinkedinIcon,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@adrian.esguerra',
      href:
        socials.find((s) => s.id === 'instagram')?.href ||
        'https://www.instagram.com/adriansgrrx/',
      Icon: InstagramIcon,
    },
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contact.email).then(() => {
      setCopiedEmail(true);
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.8 },
      });
      setTimeout(() => setCopiedEmail(false), 2000);
    });
  };

  return (
    <section id="contact" className="scroll-mt-12 pb-2 pt-6">
      <div className="text-xs tracking-widest uppercase text-neutral-500 font-mono mb-8">
        <span>05 / Contact Me</span>
      </div>

      <div className="space-y-10">
        <div>
          <h2 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
            {contact.heading}
          </h2>
          {contact.subheading && (
            <p className="text-xs sm:text-sm text-neutral-400 font-mono mt-1">
              {contact.subheading}
            </p>
          )}
        </div>

        {/* Row 1: Direct Contact Line Items */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-6 sm:gap-y-0 pt-6 border-t border-white/10">
          <div className="space-y-1 sm:pr-6">
            <div className="text-xs text-neutral-500 font-mono">Email Address</div>
            <button
              onClick={handleCopyEmail}
              className="text-sm font-medium text-neutral-200 hover:text-[#a8c7fa] transition-colors break-all text-left flex items-center gap-2 cursor-pointer"
            >
              <span>{contact.email}</span>
              <span className="text-[11px] font-mono text-neutral-400 shrink-0">
                {copiedEmail ? <span className="text-emerald-400">Copied</span> : 'Copy'}
              </span>
            </button>
          </div>

          <div className="relative space-y-1 sm:px-6">
            <span
              aria-hidden="true"
              className="hidden sm:block absolute left-0 inset-y-1.5 border-l border-white/10"
            />
            <div className="text-xs text-neutral-500 font-mono">Mobile</div>
            <a
              href={contact.phoneHref}
              className="text-sm font-medium text-neutral-200 hover:text-[#a8c7fa] transition-colors block"
            >
              {contact.phone}
            </a>
          </div>

          <div className="relative space-y-1 sm:pl-6">
            <span
              aria-hidden="true"
              className="hidden sm:block absolute left-0 inset-y-1.5 border-l border-white/10"
            />
            <div className="text-xs text-neutral-500 font-mono">Location & Schedule</div>
            <div className="text-sm font-medium text-neutral-200">{contact.location}</div>
            <div className="text-xs text-neutral-400">{contact.workPreference}</div>
          </div>
        </div>

        {/* Row 2: Social Profiles (3 Columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-6 sm:gap-y-0 pt-6 border-t border-white/10">
          {socialItems.map(({ id, label, handle, href, Icon }, idx) => (
            <div
              key={id}
              className={`relative space-y-1 ${
                idx === 0 ? 'sm:pr-6' : idx === 1 ? 'sm:px-6' : 'sm:pl-6'
              }`}
            >
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute left-0 inset-y-1.5 border-l border-white/10"
                />
              )}
              <div className="text-xs text-neutral-500 font-mono">{label}</div>
              <a
                href={href}
                target="_blank"
                rel="me noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm font-medium text-neutral-200 hover:text-[#a8c7fa] transition-colors"
                aria-label={label}
              >
                <Icon className="w-3.5 h-3.5 text-[#a8c7fa] shrink-0" />
                <span>{handle}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-0.5 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
