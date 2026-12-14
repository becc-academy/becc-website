/**
 * Partners and sponsors shown in the logo strip on the Home page.
 * The strip stays hidden until at least one partner is added here.
 *
 * Example:
 *   { name: 'Django Girls Koforidua', logo: '/assets/img/partners/django-girls.png', href: 'https://djangogirls.org/' }
 */
export interface IPartner {
  name: string;
  logo: string;
  href?: string;
}

export const PARTNERS: IPartner[] = [];

/** Real photos from Becc Academy sessions, shown in the Home page gallery. */
export const SESSION_PHOTOS = [
  {
    src: '/assets/img/gallery/django-girls-koforidua.webp',
    alt: 'Becc Academy team at Django Girls Koforidua',
    caption: 'Becc Academy team at Django Girls Koforidua',
  },
  {
    src: '/assets/img/gallery/session-laptop.webp',
    alt: 'A learner at a Becc Academy session',
    caption: 'A learner at a hands-on Becc Academy session',
  },
  {
    src: '/assets/img/gallery/facilitators.webp',
    alt: 'Becc Academy facilitators',
    caption: 'Becc Academy facilitators',
  },
  {
    src: '/assets/img/gallery/summer-code-camp-online.webp',
    alt: 'Summer Code Camp 2025 learners online',
    caption: 'Summer Code Camp 2025, online',
  },
];
