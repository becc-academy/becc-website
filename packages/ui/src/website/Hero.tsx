import React from 'react';

import { cn } from '../lib/utils';

import { SmartImage } from './SmartImage';

export interface IHeroStat {
  value: string;
  label: string;
}

export interface IHeroProps {
  title: string;
  description: string;
  stats?: IHeroStat[];
  primaryButton?: {
    label: string;
    href: string;
  };
  secondaryButton?: {
    label: string;
    href: string;
  };
  images?: string[];
  className?: string;
  /** Make the hero fill the rest of the screen below the header */
  fullHeight?: boolean;
}

// Slightly staggered, organic layout: each photo has its own size and position
// Inline styles (not Tailwind classes) so each tile always has its own height.
const TILE_STYLES: React.CSSProperties[] = [
  { aspectRatio: '10 / 9', transform: 'translateY(12px)' },
  { aspectRatio: '10 / 9', transform: 'translateY(-8px)' },
  { aspectRatio: '20 / 19' },
  { aspectRatio: '20 / 19', marginLeft: '-2%', width: '104%', transform: 'translateY(-14px)' },
];

export const Hero: React.FC<IHeroProps> = ({
  title,
  description,
  stats,
  primaryButton,
  secondaryButton,
  images,
  className = '',
  fullHeight = false,
}) => {
  return (
    <section
      className={cn(
        'bg-gradient-to-br',
        fullHeight ? 'min-h-screen-below-header flex items-center py-10 lg:py-6' : 'py-20',
        className,
      )}
      style={{
        background: `linear-gradient(to bottom right, var(--background-color), var(--surface-color))`,
      }}
    >
      <div className="container mx-auto w-full px-4">
        <div
          className={cn(
            'grid items-center gap-12 lg:grid-cols-2',
            fullHeight && 'gap-10 lg:gap-12',
          )}
        >
          {/* Content */}
          <div
            className={cn('text-left', fullHeight ? 'space-y-6 xl:space-y-8' : 'space-y-8')}
            data-aos="fade-right"
            data-aos-delay="100"
          >
            <h1
              className={cn(
                'font-bold leading-tight',
                fullHeight
                  ? 'text-4xl md:text-5xl lg:text-[clamp(2.5rem,6.5svh,3.75rem)]'
                  : 'text-4xl md:text-5xl lg:text-6xl',
              )}
              style={{ color: 'var(--heading-color)' }}
            >
              {title}
            </h1>
            <p
              className="text-lg leading-relaxed text-left"
              style={{ color: 'var(--default-color)' }}
            >
              {description}
            </p>

            {/* Stats */}
            {stats && stats.length > 0 && (
              <div className="flex flex-wrap gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold" style={{ color: 'var(--accent-color)' }}>
                      {stat.value}
                    </div>
                    <div className="text-sm mt-1" style={{ color: 'var(--default-color)' }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            {(primaryButton ?? secondaryButton) && (
              <div className="flex flex-wrap gap-4">
                {primaryButton && (
                  <a
                    href={primaryButton.href}
                    className="inline-flex h-12 items-center justify-center rounded-lg px-7 font-semibold transition-all duration-300 hover:-translate-y-0.5"
                    style={{
                      backgroundColor: 'var(--accent-color)',
                      color: 'var(--contrast-color)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--accent-color)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--accent-color)';
                    }}
                  >
                    {primaryButton.label}
                  </a>
                )}
                {secondaryButton && (
                  <a
                    href={secondaryButton.href}
                    className="inline-flex h-12 items-center justify-center rounded-lg border border-black/15 px-7 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-black/30"
                    style={{
                      backgroundColor: 'var(--surface-color)',
                      color: 'var(--default-color)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--background-color)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--surface-color)';
                    }}
                  >
                    {secondaryButton.label}
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Image Grid */}
          {images && images.length > 0 && (
            <div
              className={cn(
                'grid grid-cols-2',
                fullHeight
                  ? 'mx-auto w-full max-w-2xl gap-x-5 gap-y-7 lg:max-w-[min(100%,48rem,calc((100svh-var(--header-height)-7rem)*1.1))]'
                  : 'gap-3 sm:gap-4',
              )}
              data-aos="zoom-in"
              data-aos-delay="200"
            >
              {images.map((image, index) => (
                <div
                  key={index}
                  className={cn('group relative overflow-hidden rounded-[1.75rem]')}
                  style={
                    fullHeight ? TILE_STYLES[index % TILE_STYLES.length] : { aspectRatio: '1 / 1' }
                  }
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
                    style={{
                      background: `linear-gradient(to bottom right, var(--accent-color)33, var(--accent-color)33)`,
                    }}
                  />
                  <SmartImage
                    src={image}
                    alt={`Becc Academy student learning ${index + 1}`}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                    priority
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
