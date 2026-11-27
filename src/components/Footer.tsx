import React from 'react';
import { CHURCH_DATA } from '../data/churchData';
import { track } from '../lib/analytics';
import { ChurchLogo } from './ChurchLogo';

interface FooterProps {
  onOpenPrivacyPolicy: (triggerEl: HTMLElement | null) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacyPolicy }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      data-nav-surface="navy"
      className="border-t border-white/15 bg-[#0A2540] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-6 sm:pb-16 lg:px-8">
        {/* Zone 1: Identity on left, schedules & primary action on right */}
        <div className="flex flex-col gap-10 border-b border-white/15 pb-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md">
            <a
              href="#inicio"
              className="inline-flex items-center gap-3.5 rounded-md focus-visible:outline-[#F4D35E]"
            >
              <ChurchLogo variant="light" className="h-14 w-14 shrink-0" />
              <span className="font-display text-lg font-semibold leading-snug text-white">
                {CHURCH_DATA.identity.name}
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-white/82">
              {CHURCH_DATA.identity.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-end lg:gap-10">
            <div className="space-y-1.5 text-sm text-white/85">
              <p className="font-semibold text-[#F4D35E] tabular-nums">
                Domingos 9:00 AM (ayuno) y 10:30 AM (normal) · Reuniones de lunes a sábado
              </p>
              <p>{CHURCH_DATA.location.addressLine}</p>
              <p className="tabular-nums">
                {CHURCH_DATA.identity.phoneDisplay} · {CHURCH_DATA.identity.email}
              </p>
            </div>

            <a
              href="#planifica-visita"
              onClick={() => track('cta_visita_click', { source: 'footer' })}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-md bg-[#E6C619] px-5 py-2.5 text-sm font-bold text-[#0A2540] hover:bg-[#D4B410] active:scale-[0.98] transition-[background-color,transform] duration-150 focus-visible:outline-[#F4D35E]"
            >
              Planifica tu visita este domingo
            </a>
          </div>
        </div>

        {/* Zone 2: Horizontal navigation & community channels */}
        <div className="flex flex-col gap-6 border-b border-white/15 py-6 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Navegación de pie de página">
            <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-white/85">
              {CHURCH_DATA.footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center hover:text-white underline-offset-4 hover:underline focus-visible:outline-[#F4D35E]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-[#F4D35E]">
            {CHURCH_DATA.socials.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center hover:text-white underline-offset-4 hover:underline focus-visible:outline-[#F4D35E]"
                >
                  {social.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Zone 3: Legal & privacy */}
        <div className="mt-6 flex flex-col gap-3 text-xs text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {CHURCH_DATA.identity.legalHolder}. Todos los derechos reservados.
          </p>
          <button
            type="button"
            onClick={(e) => onOpenPrivacyPolicy(e.currentTarget)}
            className="inline-flex min-h-[44px] items-center text-left font-medium text-[#F4D35E] underline underline-offset-4 hover:text-white transition-colors focus-visible:outline-[#F4D35E]"
          >
            Política de Privacidad (Ley N.° 29733)
          </button>
        </div>
      </div>
    </footer>
  );
};
