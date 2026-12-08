import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { SITE_CONTENT, type CertificationItem } from '../content';
import { useMaskedLineReveal } from '../hooks/useReveal';
import { ArrowUpRightIcon } from './Icons';

export const Activity: React.FC = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(
    null
  );

  useMaskedLineReveal(headerRef, '[data-mask-line]');

  useEffect(() => {
    if (!selectedCert) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert]);

  const certifications: readonly CertificationItem[] =
    SITE_CONTENT.activity.certifications.filter(
      (cert) =>
        cert.name.trim() !== '' ||
        cert.issuer.trim() !== '' ||
        cert.date.trim() !== '' ||
        cert.description.trim() !== '' ||
        cert.verifyUrl.trim() !== ''
    );

  if (certifications.length === 0) {
    return null;
  }

  return (
    <section id="activity" className="relative bg-espresso py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div
          ref={headerRef}
          className="mb-12 sm:mb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-6"
        >
          <h2 className="text-[clamp(2.5rem,7vw,6.25rem)] font-black uppercase tracking-tighter leading-[0.95] text-cream">
            <span className="block overflow-hidden">
              <span data-mask-line className="block">
                Beyond the{' '}
                <span className="font-serif italic font-light lowercase text-caramel">
                  code
                </span>
              </span>
            </span>
          </h2>

          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-accent-soft">
            Certifications &amp; Recognitions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {certifications.map((cert) => (
            <article
              key={cert.name}
              onClick={() => setSelectedCert(cert)}
              className="group relative cursor-pointer rounded-3xl border border-cream/10 bg-cream/5 backdrop-blur-md p-5 sm:p-6 transition-all duration-500 ease-primary hover:-translate-y-1.5 hover:border-caramel/50 hover:bg-cream/[0.08] shadow-espresso-lg flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                {/* Certificate thumbnail */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCert(cert);
                  }}
                  aria-label={`View certificate for ${cert.name}`}
                  className="relative block w-full aspect-[4/3] rounded-2xl overflow-hidden border border-cream/10 bg-espresso-darker text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-2 focus-visible:ring-offset-espresso"
                >
                  <img
                    src={cert.image}
                    alt={cert.name}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover ${
                      cert.imageFocus === 'bottom'
                        ? 'object-bottom'
                        : 'object-center'
                    } transition-transform duration-700 ease-primary group-hover:scale-105`}
                  />
                </button>

                {/* Metadata & copy */}
                <div className="space-y-2">
                  {(cert.issuer || cert.date) && (
                    <p className="text-[10px] uppercase tracking-[0.22em] text-accent-soft">
                      {[cert.issuer, cert.date].filter(Boolean).join(' · ')}
                    </p>
                  )}

                  <h3 className="text-base sm:text-lg font-bold text-cream leading-snug">
                    {cert.name}
                  </h3>

                  {cert.description.trim() !== '' && (
                    <p className="text-xs sm:text-sm leading-relaxed text-cream/70">
                      {cert.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Footer links */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-cream/10">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCert(cert);
                  }}
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-cream/75 transition-colors duration-300 group-hover:text-caramel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel rounded-sm"
                >
                  View certificate
                </button>

                {cert.verifyUrl.trim() !== '' && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="group/link inline-flex items-center gap-1.5 rounded-full bg-caramel px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-espresso-darker transition-colors duration-300 hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-2 focus-visible:ring-offset-espresso"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-500 ease-primary group-hover/link:rotate-45" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Click-to-view certificate modal rendered into document.body */}
      {selectedCert &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.name}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-espresso-darker/85 backdrop-blur-md p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border border-cream/15 bg-espresso-deep p-5 sm:p-7 shadow-espresso-lg space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-accent-soft mb-1">
                    {[selectedCert.issuer, selectedCert.date]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                  <h3 className="text-lg sm:text-xl font-bold text-cream">
                    {selectedCert.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="shrink-0 rounded-full border border-cream/20 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-cream/85 transition-colors duration-300 hover:border-caramel hover:text-caramel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel"
                >
                  Close
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-cream/10 bg-espresso-darker flex items-center justify-center">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.name}
                  className="max-h-[65vh] w-auto object-contain"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-cream/75 leading-relaxed">
                  {selectedCert.description}
                </p>

                {selectedCert.verifyUrl.trim() !== '' && (
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/modal inline-flex shrink-0 items-center gap-2 rounded-full bg-caramel px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-espresso-darker transition-colors duration-300 hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel"
                  >
                    <span>View on LinkedIn</span>
                    <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-500 ease-primary group-hover/modal:rotate-45" />
                  </a>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
