import type { JSX } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Code, Lightbulb, Palette, Sparkles, Users } from 'lucide-react';

import { CTASection, PageTitle, ServiceAccordion, SmartImage } from '@becc/ui';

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

const fadeInRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0 },
};

const ServicesPage = (): JSX.Element => {
  usePageMeta({
    title: 'Services',
    description:
      'Explore Becc Academy services: digital skills training, corporate training, mentorship, youth programs, creative workshops and innovation support.',
    path: '/services',
  });

  const services = [
    {
      id: 'digital-skills',
      image: '/assets/img/services/digital-skills.webp',
      audience: 'For students, job seekers and career changers',
      icon: Code,
      title: 'Digital Skills Training',
      description:
        'Comprehensive programs covering coding, web development, digital literacy, and essential tech skills for the modern workforce.',
      features: [
        'Python, JavaScript, and Web Development',
        'Mobile App Development',
        'Data Analysis & Visualization',
        'Digital Marketing Basics',
        'Cloud Computing Fundamentals',
      ],
      link: {
        label: 'Explore Programs',
        href: '/programs',
      },
    },
    {
      id: 'corporate-training',
      image: '/assets/img/services/corporate-training.webp',
      audience: 'For companies, NGOs and public institutions',
      icon: Briefcase,
      title: 'Corporate Training',
      description:
        'Customized learning solutions for organizations seeking to upskill their teams in digital technologies and creative problem-solving.',
      features: [
        'Team Skills Assessment',
        'Customized Learning Paths',
        'On-site or Virtual Delivery',
        'Progress Tracking & Reporting',
        'Post-Training Support',
      ],
      link: {
        label: 'Get Quote',
        href: '/contact',
      },
    },
    {
      id: 'mentorship',
      image: '/assets/img/services/mentorship.webp',
      audience: 'For learners and early-career professionals',
      icon: Users,
      title: 'Mentorship Programs',
      description:
        'One-on-one guidance from industry professionals to help you navigate your career path and achieve your goals.',
      features: [
        'Career Counseling',
        'Technical Mentorship',
        'Project Guidance',
        'Industry Networking',
        'Portfolio Development',
      ],
      link: {
        label: 'Find a Mentor',
        href: '/contact',
      },
    },
    {
      id: 'youth',
      image: '/assets/img/services/youth.webp',
      audience: 'For young learners aged 6 to 18',
      icon: Sparkles,
      title: 'Youth Programs',
      description:
        'Engaging programs designed specifically for young learners (ages 6-18) to explore technology and creativity in a fun, supportive environment.',
      features: [
        'Coding for Kids (Ages 6-12)',
        'Teen Tech Bootcamps',
        'STEAM Workshops',
        'Digital Storytelling',
        'Game Development',
      ],
      link: {
        label: 'View Youth Programs',
        href: '/programs#innovators-program',
      },
    },
    {
      id: 'creative-workshops',
      image: '/assets/img/services/creative-workshops.webp',
      audience: 'For aspiring designers and content creators',
      icon: Palette,
      title: 'Creative Workshops',
      description:
        'Hands-on workshops that blend creativity with technology, including graphic design, video editing, and content creation.',
      features: [
        'Graphic Design with Adobe Suite',
        'Video Production & Editing',
        'UI/UX Design Basics',
        'Content Creation for Social Media',
        '3D Modeling & Animation',
      ],
      link: {
        label: 'Join Workshop',
        href: '/events',
      },
    },
    {
      id: 'innovation',
      image: '/assets/img/services/innovation.webp',
      audience: 'For aspiring founders and student innovators',
      icon: Lightbulb,
      title: 'Innovation & Entrepreneurship',
      description:
        'Programs focused on developing entrepreneurial mindset, innovation thinking, and business skills for aspiring tech entrepreneurs.',
      features: [
        'Design Thinking Workshops',
        'Startup Fundamentals',
        'Pitch Development',
        'Business Model Canvas',
        'Product Development',
      ],
      link: {
        label: 'Start Building',
        href: '/programs#innovators-program',
      },
    },
  ];

  return (
    <>
      <main className="main">
        {/* Page Title */}
        <PageTitle
          title="Services"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
          ]}
        />

        {/* Services Introduction Section */}
        <section className="py-20" style={{ backgroundColor: 'var(--surface-color)' }}>
          <div className="container mx-auto px-4">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              {/* Image */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInRight}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <SmartImage
                  src="/assets/img/service.jpeg"
                  alt="Becc Academy Services"
                  width={768}
                  height={768}
                  className="rounded-2xl shadow-xl w-full h-auto"
                />
              </motion.div>

              {/* Content */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInLeft}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-left"
              >
                <h3
                  className="text-3xl md:text-4xl font-bold mb-6"
                  style={{ color: 'var(--heading-color)' }}
                >
                  Empowering Growth Through Digital Education & Partnerships
                </h3>
                <p
                  className="text-lg leading-relaxed mb-4"
                  style={{ color: 'var(--default-color)' }}
                >
                  At Becc Academy, we provide comprehensive learning solutions that combine
                  practical skills development with creative thinking and entrepreneurial mindset.
                  Our services are designed to meet the diverse needs of learners aged 6-30, from
                  coding basics to advanced professional development.
                </p>
                <p className="text-lg leading-relaxed" style={{ color: 'var(--default-color)' }}>
                  Whether you&apos;re starting your digital journey, enhancing your creative
                  capabilities, or seeking specialized corporate training, our expert-led programs
                  and personalized approach ensure meaningful learning outcomes that translate to
                  real-world success.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Grid Section */}
        <section className="py-20" style={{ backgroundColor: 'var(--background-color)' }}>
          <div className="container mx-auto px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
            >
              <ServiceAccordion
                items={services.map(({ id, title, description, audience, image, link }) => ({
                  id,
                  title,
                  description,
                  audience,
                  image,
                  link,
                }))}
              />
            </motion.div>
          </div>
        </section>
      </main>

      {/* CTA Section */}
      <CTASection
        title="Ready to Start Your Learning Journey?"
        description="Connect with our team to learn more about our programs and find the right path for you."
        primaryButton={{ label: 'Contact Us', href: '/contact' }}
      />
    </>
  );
};

export default ServicesPage;
