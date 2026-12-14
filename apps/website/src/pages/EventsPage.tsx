import { type JSX, useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Facebook, Instagram, Linkedin, Search, Twitter } from 'lucide-react';

import { EventCard, type IEventCardProps, PageTitle, SmartImage } from '@becc/ui';

import { usePageMeta } from '@/hooks/usePageMeta';
import { isPastEvent, upcomingEventsYear } from '@/utils/eventDates';
import { shareLink } from '@/utils/share';

const SOCIAL_LINKS = [
  { icon: Twitter, href: 'https://x.com/BECCAcademy', label: 'X' },
  { icon: Facebook, href: 'https://www.facebook.com/beccacademy', label: 'Facebook' },
  { icon: Instagram, href: 'https://www.instagram.com/beccacademy/', label: 'Instagram' },
  { icon: Linkedin, href: 'https://www.linkedin.com/company/beccacademy/', label: 'LinkedIn' },
];

const EventsPage = (): JSX.Element => {
  usePageMeta({
    title: 'Events',
    description:
      'See upcoming Becc Academy workshops, seminars and community events, and register to take part.',
    path: '/events',
  });

  const navigate = useNavigate();
  // Filters live in the URL (e.g. /events?category=academic&q=python),
  // so a refresh or a shared link keeps them
  const [searchParams, setSearchParams] = useSearchParams();
  // Typed text is kept locally so fast typing isn't lost, then mirrored into the URL
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') ?? '');
  const categoryFilter = searchParams.get('category') ?? 'all';
  const updateParam = (key: string, value: string, emptyValue = ''): void => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value && value !== emptyValue) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true },
    );
  };
  useEffect(() => {
    const timer = setTimeout(() => updateParam('q', searchQuery.trim() ? searchQuery : ''), 250);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);
  const setCategoryFilter = (value: string): void => updateParam('category', value, 'all');

  type TEvent = IEventCardProps & {
    id: string;
    date: { day: string; month: string; year: string };
  };

  const events: TEvent[] = [
    {
      id: 'humble-data-workshop',
      image: '/assets/img/education/events-5.webp',
      date: { day: '22', month: 'Nov', year: '2025' },
      category: { label: 'Workshop', type: 'academic' },
      time: '09:00 AM - 04:00 PM',
      title: 'Humble Data Workshop',
      description:
        'A one-day introduction to data analysis, where participants learned how to prepare and position themselves as data analysts, from beginner to advanced.',
      location: 'Virtual Event',
      participants: 'Open to all',
      delay: 0,
    },
    {
      id: 'general-annual-meeting',
      image: '/assets/img/education/events-6.webp',
      date: { day: '22', month: 'Dec', year: '2025' },
      category: { label: 'Meeting', type: 'community' },
      time: 'All Day',
      title: 'General Annual Meeting',
      description:
        "Our annual general meeting, where members reviewed the year's achievements, discussed plans and celebrated our community together.",
      location: '',
      participants: 'Open to all members',
      delay: 0.1,
    },
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredEvents = events.filter((event) => {
    const matchesCategory = categoryFilter === 'all' || event.category.type === categoryFilter;
    const searchableContent = [
      event.title,
      event.description,
      event.location,
      event.category.label,
      event.date.day,
      event.date.month,
      event.date.year,
    ]
      .join(' ')
      .toLowerCase();

    return matchesCategory && searchableContent.includes(normalizedQuery);
  });

  const upcomingEvents = filteredEvents.filter((event) => !isPastEvent(event.date));
  const pastEvents = filteredEvents.filter((event) => isPastEvent(event.date)).reverse();
  const hasUpcomingEvents = events.some((event) => !isPastEvent(event.date));

  // Only show category filters that have at least one event
  const usedTypes = new Set(events.map((event) => event.category.type));
  const categoryOptions = [
    { value: 'all', label: 'All' },
    ...[
      { value: 'academic', label: 'Workshops' },
      { value: 'community', label: 'Community' },
      { value: 'sports', label: 'Sports' },
      { value: 'arts', label: 'Arts' },
    ].filter((category) => usedTypes.has(category.value as TEvent['category']['type'])),
  ];

  const renderEventGrid = (list: TEvent[], isPast: boolean): JSX.Element => (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {list.map(({ id, ...event }, index) => (
        <motion.div
          key={id}
          className="h-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <EventCard
            {...event}
            isPast={isPast}
            onDetails={() => {
              void navigate(`/events/${id}`);
            }}
            onShare={() => {
              void shareLink(event.title, `${window.location.origin}/events/${id}`);
            }}
          />
        </motion.div>
      ))}
    </div>
  );

  return (
    <main className="min-h-screen" style={{ backgroundColor: 'var(--background-color)' }}>
      <PageTitle
        title="Events"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Events', href: '/events' },
        ]}
      />

      {/* Events Listing */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <label className="relative w-full lg:max-w-md" htmlFor="event-search">
              <span className="sr-only">Search events</span>
              <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-becc-accent" />
              <input
                id="event-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Find an event..."
                className="h-14 w-full rounded-full border border-black/10 bg-white pl-14 pr-5 outline-none transition-colors placeholder:text-black/40 focus:border-becc-accent focus:outline-none focus:ring-0"
              />
            </label>

            <div
              className="flex max-w-full gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden lg:justify-end"
              role="group"
              aria-label="Filter events by category"
            >
              {categoryOptions.map((category) => {
                const isActive = categoryFilter === category.value;

                return (
                  <button
                    key={category.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setCategoryFilter(category.value)}
                    className={`h-11 shrink-0 rounded-full px-5 text-sm font-semibold transition-all focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f14e05] ${
                      isActive
                        ? 'bg-becc-accent text-white'
                        : 'border border-black/5 bg-white text-black/65 hover:border-becc-accent/30 hover:text-becc-accent'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Upcoming events */}
          <h2 className="mb-5 text-2xl font-bold" style={{ color: 'var(--heading-color)' }}>
            Upcoming events
          </h2>
          {upcomingEvents.length > 0 ? (
            renderEventGrid(upcomingEvents, false)
          ) : hasUpcomingEvents ? (
            <div className="rounded-[2rem] border border-black/5 bg-white px-6 py-10 text-center">
              <Calendar className="mx-auto mb-4 h-10 w-10 text-becc-accent" />
              <p className="text-lg font-semibold" style={{ color: 'var(--heading-color)' }}>
                No upcoming events match your search.
              </p>
            </div>
          ) : (
            <div
              className="grid overflow-hidden rounded-[2rem] lg:grid-cols-[1.15fr_1fr]"
              style={{ backgroundColor: 'var(--heading-color)' }}
            >
              <div className="flex flex-col justify-center px-7 py-10 text-left sm:px-12 sm:py-14">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white/85">
                  <Calendar className="h-4 w-4" />
                  {upcomingEventsYear()} calendar
                </span>
                <h3 className="mt-5 text-3xl font-bold leading-tight !text-white sm:text-4xl">
                  New events for {upcomingEventsYear()} are coming soon.
                </h3>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-white/80">
                  We&apos;re planning the next round of workshops, bootcamps and community meetups.
                  Follow us to hear about dates first, or talk to us about hosting or partnering on
                  an event.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-becc-accent px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    Host or partner with us
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <div className="flex items-center gap-2">
                    {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Becc Academy on ${label}`}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-[color:var(--heading-color)]"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <div className="relative min-h-[240px] overflow-hidden lg:min-h-full">
                <SmartImage
                  src="/assets/img/services/creative-workshops.webp"
                  alt="Becc Academy team at a past community event"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                {/* Soft fade from the burgundy panel into the photo */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-24 lg:hidden"
                  style={{
                    background: 'linear-gradient(to bottom, var(--heading-color), transparent)',
                  }}
                />
                <div
                  className="pointer-events-none absolute inset-y-0 left-0 hidden w-40 lg:block"
                  style={{
                    background: 'linear-gradient(to right, var(--heading-color), transparent)',
                  }}
                />
                <span className="absolute bottom-4 left-4 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white">
                  From a past Becc Academy event
                </span>
              </div>
            </div>
          )}

          {/* Past events */}
          <h2 className="mb-5 mt-14 text-2xl font-bold" style={{ color: 'var(--heading-color)' }}>
            Past events
          </h2>
          {pastEvents.length > 0 ? (
            renderEventGrid(pastEvents, true)
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-12 text-center"
            >
              <Calendar
                className="w-16 h-16 mx-auto mb-4"
                style={{ color: 'var(--default-color)' }}
              />
              <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--heading-color)' }}>
                No matching events
              </h3>
              <p style={{ color: 'var(--default-color)' }}>Try another search term or category.</p>
            </motion.div>
          )}
        </div>
      </section>
    </main>
  );
};

export default EventsPage;
