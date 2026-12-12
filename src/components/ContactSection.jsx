import React, { useState } from 'react';
import confetti from 'canvas-confetti';

export default function ContactSection({ contact }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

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
    <section id="contact" className="scroll-mt-12 pb-24 pt-6">
      <div className="text-xs tracking-widest uppercase text-neutral-500 font-mono mb-8">
        <span>05 / Contact Me</span>
      </div>

      <div className="space-y-10">
        <div>
          <h2 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
            {contact.heading}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 font-mono mt-1">
            {contact.subheading}
          </p>
        </div>

        {/* Flat Contact Line Items with Divider */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/10">
          <div className="space-y-1">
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

          <div className="space-y-1">
            <div className="text-xs text-neutral-500 font-mono">Mobile</div>
            <a
              href={contact.phoneHref}
              className="text-sm font-medium text-neutral-200 hover:text-[#a8c7fa] transition-colors block"
            >
              {contact.phone}
            </a>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-neutral-500 font-mono">Location & Schedule</div>
            <div className="text-sm font-medium text-neutral-200">{contact.location}</div>
            <div className="text-xs text-neutral-400">{contact.workPreference}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
