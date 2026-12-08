import React from 'react';
import { SITE_CONTENT } from '../content';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 bg-espresso-deep border-t border-cream/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-cream/65">
          &copy; 2026 {SITE_CONTENT.identity.name}
        </p>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            {SITE_CONTENT.footerLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="text-xs text-cream/65 transition-colors duration-300 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-espresso-deep rounded-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
};
