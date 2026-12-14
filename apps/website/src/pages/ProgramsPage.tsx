/* eslint-disable simple-import-sort/imports */
import { motion } from 'framer-motion';
import { Award, GraduationCap, TrendingUp, Users } from 'lucide-react';
import { type JSX, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

import { MetricCard, PageTitle, ProgramCard, SectionTitle } from '@becc/ui';

import ProgramEnquiryModal from '@/components/ProgramEnquiryModal';
import ProgramsFaq from '@/components/ProgramsFaq';
import { INNOVATORS_PROGRAM_STATS, SITE_STATS } from '@/data/siteStats';
import { usePageMeta } from '@/hooks/usePageMeta';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// Placeholder until management confirms each programme's fee and next intake date
const PROGRAM_TBC = 'To be confirmed';

/** "Educators Network (Train-the-Trainer)" -> "educators-network" */
const programSlug = (title: string): string =>
  title
    .toLowerCase()
    .replace(/\(.*?\)/g, '')
    .trim()
    .replace(/[^a-z0-9]+/g, '-');

const ProgramsPage = (): JSX.Element => {
  // The enquiry form's state lives in the URL (e.g. /programs?apply=innovators-program),
  // so a refresh, the back button or a shared link keeps it open on the right programme.
  const [searchParams, setSearchParams] = useSearchParams();
  const applySlug = searchParams.get('apply');
  const setEnquiryProgram = useCallback(
    (title: string | null) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (title) next.set('apply', programSlug(title));
        else next.delete('apply');
        return next;
      });
    },
    [setSearchParams],
  );
  const closeEnquiry = useCallback(() => setEnquiryProgram(null), [setEnquiryProgram]);

  usePageMeta({
    title: 'Programs',
    description:
      'Discover Becc Academy programs, including the Innovators Program, Summer Code Camp, Foundations Lab and the Educators Network, all built around hands-on learning.',
    path: '/programs',
  });

  // Programs data
  const programs = [
    {
      image: '/assets/img/education/education-1.webp',
      title: 'Innovators Program',
      description:
        'A comprehensive program combining technical skills, design thinking, and entrepreneurship. Build real products and launch your own ventures.',
      fee: PROGRAM_TBC,
      nextIntake: PROGRAM_TBC,
      duration: INNOVATORS_PROGRAM_STATS.duration,
      level: 'Ages 6-30',
      badge: 'Flagship Program',
      stats: {
        students: INNOVATORS_PROGRAM_STATS.students,
        successRate: INNOVATORS_PROGRAM_STATS.successRate,
      },
    },
    {
      image: '/assets/img/education/education-3.webp',
      title: 'Summer Code Camp',
      description:
        'An engaging introduction to coding, robotics, and digital creativity for young learners. Build games, animations, and basic applications.',
      fee: PROGRAM_TBC,
      nextIntake: PROGRAM_TBC,
      duration: '3 Weeks',
      level: 'Ages 18-35',
      badge: 'Seasonal',
      stats: {
        students: '30+ Students',
        successRate: '95% Success Rate',
      },
    },
    {
      image: '/assets/img/programs/foundations-lab.webp',
      title: 'Foundations Lab',
      description:
        'Master the fundamentals of programming, web development, and software engineering through hands-on projects and real-world applications.',
      fee: PROGRAM_TBC,
      nextIntake: PROGRAM_TBC,
      duration: '4 Months',
      level: 'Ages 18-30',
      badge: 'Popular',
      stats: {
        students: '40+ Students',
        successRate: '88% Success Rate',
      },
    },
    {
      image: '/assets/img/programs/educators-network.webp',
      title: 'Educators Network (Train-the-Trainer)',
      description:
        'Empower educators with modern teaching methodologies, digital tools, and curriculum development skills to inspire the next generation.',
      fee: PROGRAM_TBC,
      nextIntake: PROGRAM_TBC,
      duration: '2 Months',
      level: 'Educators',
      stats: {
        students: '25+ Teachers',
        successRate: '92% Success Rate',
      },
    },
  ];

  const enquiryProgram = applySlug
    ? (programs.find((p) => programSlug(p.title) === applySlug)?.title ?? null)
    : null;

  const metrics = [
    {
      value: String(programs.length),
      label: 'Core Programs',
      icon: GraduationCap,
    },
    {
      value: SITE_STATS.studentMentorRatio,
      label: 'Student-Mentor Ratio',
      icon: Users,
    },
    {
      value: SITE_STATS.completionRate,
      label: 'Completion Rate',
      icon: TrendingUp,
    },
    {
      value: SITE_STATS.alumniNetwork,
      label: 'Alumni Network',
      icon: Award,
    },
  ];

  return (
    <main>
      {/* Page Title */}
      <PageTitle
        title="Our Programs"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Programs', href: '/programs' },
        ]}
      />

      {/* Programs Section */}
      <section className="py-16" style={{ backgroundColor: 'var(--background-color)' }}>
        <div className="container mx-auto px-4">
          {/* Introduction */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Left Column - Content */}
            <motion.div
              className="text-left"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInLeft}
            >
              <h3 className="text-3xl font-bold mb-4" style={{ color: 'var(--heading-color)' }}>
                Transform Your Future Through Practical Learning
              </h3>
              <p className="text-lg mb-4 leading-relaxed" style={{ color: 'var(--default-color)' }}>
                Our hands-on programs combine technical skills, creative thinking, and
                entrepreneurial mindset to prepare learners ages 6-30 for success in the digital
                age.
              </p>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--default-color)' }}>
                Whether you&apos;re starting your coding journey, developing creative skills, or
                launching a business idea, our project-based curriculum and expert mentorship will
                help you achieve your goals.
              </p>
              <motion.button
                type="button"
                onClick={() => setEnquiryProgram('Innovators Program')}
                className="inline-block px-8 py-3 rounded-lg font-semibold transition-colors"
                style={{
                  backgroundColor: 'var(--accent-color)',
                  color: 'var(--contrast-color)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    'color-mix(in srgb, var(--accent-color) 80%, black)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--accent-color)';
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Apply Now
              </motion.button>
            </motion.div>

            {/* Right Column - Metrics */}
            <motion.div
              className="grid grid-cols-2 gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer}
            >
              {metrics.map((metric, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <MetricCard
                    value={metric.value}
                    label={metric.label}
                    icon={metric.icon}
                    delay={index * 0.1}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Programs Grid */}
          <div className="pt-8">
            <SectionTitle
              title="Our Academic Programs"
              subtitle="Explore our diverse range of programs designed to unlock your potential"
              className="mb-8"
            />
          </div>

          <motion.div
            className="grid lg:grid-cols-3 md:grid-cols-2 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {programs.map((program, index) => (
              <motion.div
                key={index}
                id={program.title
                  .toLowerCase()
                  .replace(/\(.*?\)/g, '')
                  .trim()
                  .replace(/[^a-z0-9]+/g, '-')}
                variants={fadeInUp}
                className="h-full"
              >
                <ProgramCard
                  image={program.image}
                  title={program.title}
                  description={program.description}
                  duration={program.duration}
                  level={program.level}
                  badge={program.badge}
                  stats={program.stats}
                  fee={program.fee}
                  nextIntake={program.nextIntake}
                  actionLabel="Apply or enquire"
                  onLearnMore={() => setEnquiryProgram(program.title)}
                  delay={index * 0.1}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <ProgramsFaq />

      <ProgramEnquiryModal
        program={enquiryProgram}
        programs={programs.map((p) => p.title)}
        onClose={closeEnquiry}
        onProgramChange={setEnquiryProgram}
      />
    </main>
  );
};

export default ProgramsPage;
