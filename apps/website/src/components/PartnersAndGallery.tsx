import type { JSX } from 'react';

import { SmartImage } from '@becc/ui';

import { PARTNERS, SESSION_PHOTOS } from '@/data/partners';

/** Partner logo strip (hidden until logos are added) and a small gallery of real session photos. */
const PartnersAndGallery = (): JSX.Element => (
  <section className="py-16 sm:py-20" style={{ backgroundColor: 'var(--background-color)' }}>
    <div className="container mx-auto px-4">
      {PARTNERS.length > 0 && (
        <div className="mb-16 text-center">
          <p className="mb-6 text-sm font-semibold uppercase tracking-wider text-becc-accent">
            Our partners and sponsors
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {PARTNERS.map((partner) => {
              const logo = (
                <SmartImage
                  noSkeleton
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  className="h-12 w-auto object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
                />
              );
              return partner.href ? (
                <a key={partner.name} href={partner.href} target="_blank" rel="noopener noreferrer">
                  {logo}
                </a>
              ) : (
                <span key={partner.name}>{logo}</span>
              );
            })}
          </div>
        </div>
      )}

      <div className="mb-8 text-left">
        <p className="text-sm font-semibold uppercase tracking-wider text-becc-accent">
          From our sessions
        </p>
        <h2
          className="mt-2 text-3xl font-bold sm:text-4xl"
          style={{ color: 'var(--heading-color)' }}
        >
          Learning in action
        </h2>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {SESSION_PHOTOS.map((photo) => (
          <figure
            key={photo.src}
            className="group relative overflow-hidden rounded-[1.5rem]"
            style={{ aspectRatio: '4 / 3' }}
          >
            <SmartImage
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Caption: always shown on touch screens, on hover elsewhere */}
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-10 text-left text-sm font-medium text-white transition-opacity duration-300 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100">
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default PartnersAndGallery;
