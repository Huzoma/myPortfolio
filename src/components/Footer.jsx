import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { contactDetails } from '@/lib/contactDetails';

const contactLinks = [
  { label: 'Uzoma on GitHub', href: contactDetails.githubUrl, Icon: Github, external: true },
  { label: 'Uzoma on LinkedIn', href: contactDetails.linkedInUrl, Icon: Linkedin, external: true },
  { label: 'Email Uzoma', href: `mailto:${contactDetails.email}`, Icon: Mail },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#0A0A0A] pt-16 pb-24">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 text-center md:flex-row md:items-end md:text-left">
        <div>
          <h4 className="mb-2 font-sans text-xl font-black uppercase tracking-widest text-slate-900 dark:text-white">
            UZO.IO
          </h4>
          <p className="font-mono text-xs text-slate-600 dark:text-neutral-400">
            © {new Date().getFullYear()} ALL RIGHTS RESERVED.
          </p>
        </div>

        <nav aria-label="Social profiles and email" className="flex flex-wrap justify-center gap-3">
          {contactLinks.map(({ label, href, Icon, external }) => (
            <a
              key={href}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              aria-label={label}
              className="inline-flex size-11 items-center justify-center border glass-frosted glass-rim border-slate-500 text-slate-700 hover:border-blue-600 hover:text-blue-700 dark:border-slate-400 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-100 dark:focus-visible:ring-offset-[#0A0A0A]"
            >
              <Icon size={18} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
