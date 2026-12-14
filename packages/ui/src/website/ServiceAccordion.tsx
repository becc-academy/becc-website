import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import { cn } from '../lib/utils';

import { SmartImage } from './SmartImage';

export interface IServiceAccordionItem {
  id: string;
  title: string;
  description: string;
  /** Who the service is for, shown under the description */
  audience?: string;
  image: string;
  link?: {
    label: string;
    href: string;
  };
}

export interface IServiceAccordionProps {
  items: IServiceAccordionItem[];
  className?: string;
}

/**
 * Expanding photo panels: one wide active panel, the rest narrow with a
 * vertical title. Hover, focus or click opens a panel. Stacks on mobile.
 */
export const ServiceAccordion: React.FC<IServiceAccordionProps> = ({ items, className }) => {
  const [activeId, setActiveId] = useState(items[0]?.id);

  // Open the panel named in the URL hash, e.g. /services#youth
  useEffect(() => {
    const openFromHash = (): void => {
      const hash = window.location.hash.replace('#', '');
      if (hash && items.some((item) => item.id === hash)) setActiveId(hash);
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, [items]);

  return (
    <div className={cn('flex flex-col gap-3 lg:h-[560px] lg:flex-row', className)}>
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <div
            key={item.id}
            id={item.id}
            role="button"
            tabIndex={0}
            aria-expanded={isActive}
            aria-label={item.title}
            onMouseEnter={() => setActiveId(item.id)}
            onFocus={() => setActiveId(item.id)}
            onClick={() => setActiveId(item.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveId(item.id);
              }
            }}
            className={cn(
              'relative cursor-pointer overflow-hidden rounded-[1.75rem] outline-none transition-all duration-500 ease-out focus-visible:ring-4 focus-visible:ring-orange-400/60',
              isActive ? 'h-[440px] lg:h-auto lg:flex-[5]' : 'h-20 lg:h-auto lg:flex-1',
            )}
            style={{ backgroundColor: 'var(--heading-color)' }}
          >
            <SmartImage
              src={item.image}
              alt=""
              loading="lazy"
              className={cn(
                'absolute inset-0 h-full w-full object-cover transition-transform duration-700',
                isActive ? 'scale-100' : 'scale-110',
              )}
            />
            {/* Dark overlay: stronger at the bottom where the text sits */}
            <div
              className={cn(
                'absolute inset-0 transition-opacity duration-500',
                isActive ? 'bg-gradient-to-t from-black/85 via-black/40 to-black/5' : 'bg-black/55',
              )}
            />

            {/* Collapsed title: vertical on desktop, horizontal on mobile */}
            <div
              className={cn(
                'absolute inset-0 flex items-center px-6 transition-opacity duration-300 lg:items-end lg:justify-center lg:px-0 lg:pb-8',
                isActive ? 'pointer-events-none opacity-0' : 'opacity-100',
              )}
            >
              <span className="text-lg font-semibold text-white lg:rotate-180 lg:whitespace-nowrap lg:text-xl lg:[writing-mode:vertical-rl]">
                {item.title}
              </span>
            </div>

            {/* Expanded content */}
            <div
              className={cn(
                'absolute inset-x-0 bottom-0 p-6 text-left transition-all duration-500 sm:p-10',
                isActive
                  ? 'translate-y-0 opacity-100 delay-200'
                  : 'pointer-events-none translate-y-4 opacity-0',
              )}
            >
              <h3 className="max-w-md text-3xl font-bold leading-tight !text-white sm:text-4xl">
                {item.title}
              </h3>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-white/90">
                {item.description}
              </p>
              {item.audience && (
                <p className="mt-2 max-w-lg text-sm text-white/70">{item.audience}</p>
              )}
              {item.link && (
                <Link
                  to={item.link.href}
                  tabIndex={isActive ? 0 : -1}
                  onClick={(e) => e.stopPropagation()}
                  className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-colors hover:opacity-90"
                  style={{ backgroundColor: 'var(--accent-color)' }}
                >
                  {item.link.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
