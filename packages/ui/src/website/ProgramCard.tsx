import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Calendar, GraduationCap, Users } from 'lucide-react';

import { fadeInUp, glowHover } from '../lib/animations';
import { cn } from '../lib/utils';

import { SmartImage } from './SmartImage';

export interface IProgramCardProps {
  image: string;
  title: string;
  description: string;
  duration: string;
  level: string;
  badge?: string;
  stats?: {
    students?: string;
    successRate?: string;
  };
  /** e.g. "Free", "GH₵200 per month" or "To be confirmed" */
  fee?: string;
  /** e.g. "10 January 2027" or "To be confirmed" */
  nextIntake?: string;
  onLearnMore?: () => void;
  /** Label for the action button. Defaults to "Get in Touch". */
  actionLabel?: string;
  className?: string;
  delay?: number;
}

export const ProgramCard: React.FC<IProgramCardProps> = ({
  image,
  title,
  description,
  duration,
  level,
  badge,
  stats,
  fee,
  nextIntake,
  onLearnMore,
  actionLabel = 'Get in Touch',
  className = '',
  delay = 0,
}) => {
  return (
    <motion.div
      className={cn(
        'flex h-full flex-col overflow-hidden rounded-2xl shadow-[0_2px_10px_rgba(20,24,32,0.06)]',
        className,
      )}
      style={{ backgroundColor: 'var(--surface-color)' }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeInUp}
      transition={{ delay }}
    >
      {/* Image Section */}
      <div className="relative overflow-hidden">
        <SmartImage src={image} alt={title} className="w-full h-48 object-cover" />
        {badge && (
          <motion.div
            className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold"
            style={{
              backgroundColor: 'var(--accent-color)',
              color: 'var(--contrast-color)',
            }}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: delay + 0.3, type: 'spring' }}
          >
            {badge}
          </motion.div>
        )}
      </div>

      {/* Content Section */}
      <div className="flex flex-1 flex-col p-6 text-left">
        {/* Program Header */}
        <div className="mb-4">
          <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--heading-color)' }}>
            {title}
          </h3>
          {stats && (
            <div
              className="flex items-center space-x-4 text-sm"
              style={{ color: 'var(--default-color)' }}
            >
              {stats.students && (
                <span className="flex items-center">
                  <Users className="w-4 h-4 mr-1" /> {stats.students}
                </span>
              )}
              {stats.successRate && (
                <span className="flex items-center">
                  <Award className="w-4 h-4 mr-1" /> {stats.successRate}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Description */}
        <p className="text-base leading-relaxed mb-4" style={{ color: 'var(--default-color)' }}>
          {description}
        </p>

        {/* Meta Information */}
        <div
          className="mt-auto mb-4 flex items-center space-x-4 text-sm"
          style={{ color: 'var(--default-color)' }}
        >
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center">
            <GraduationCap className="w-4 h-4 mr-1" />
            <span>{level}</span>
          </div>
        </div>

        {(fee ?? nextIntake) && (
          <dl className="mb-4 grid grid-cols-2 gap-3 rounded-xl border border-black/5 bg-black/[0.02] p-3 text-sm">
            {fee && (
              <div>
                <dt className="text-xs uppercase tracking-wide text-black/50">Fee</dt>
                <dd className="font-semibold" style={{ color: 'var(--heading-color)' }}>
                  {fee}
                </dd>
              </div>
            )}
            {nextIntake && (
              <div>
                <dt className="text-xs uppercase tracking-wide text-black/50">Next intake</dt>
                <dd className="font-semibold" style={{ color: 'var(--heading-color)' }}>
                  {nextIntake}
                </dd>
              </div>
            )}
          </dl>
        )}

        {/* Action Button */}
        {onLearnMore && (
          <motion.button
            onClick={onLearnMore}
            className="w-full py-3 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center"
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
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {actionLabel}
            <motion.div animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
              <ArrowRight className="w-4 h-4 ml-2" />
            </motion.div>
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

export interface IProgramItemProps {
  image: string;
  title: string;
  description: string;
  duration: string;
  level: string;
  className?: string;
  delay?: number;
}

export const ProgramItem: React.FC<IProgramItemProps> = ({
  image,
  title,
  description,
  duration,
  level,
  className = '',
  delay = 0,
}) => {
  return (
    <motion.div
      className={cn('p-4 rounded-xl shadow-md flex items-center space-x-4 text-left', className)}
      style={{ backgroundColor: 'var(--surface-color)' }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeInUp}
      transition={{ delay }}
      whileHover={{ y: -4, ...glowHover.hover }}
    >
      {/* Icon/Image */}
      <div className="flex-shrink-0">
        <SmartImage src={image} alt={title} className="w-20 h-20 object-cover rounded-lg" />
      </div>

      {/* Content */}
      <div className="flex-1">
        <h4 className="text-lg font-bold mb-1" style={{ color: 'var(--heading-color)' }}>
          {title}
        </h4>
        <p className="text-sm leading-relaxed mb-2" style={{ color: 'var(--default-color)' }}>
          {description}
        </p>
        <div
          className="flex items-center space-x-3 text-sm"
          style={{ color: 'var(--default-color)' }}
        >
          <span>{duration}</span>
          <span>•</span>
          <span>{level}</span>
        </div>
      </div>

      {/* Arrow */}
      <motion.div
        className="flex-shrink-0"
        animate={{ x: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <ArrowRight className="w-5 h-5" style={{ color: 'var(--accent-color)' }} />
      </motion.div>
    </motion.div>
  );
};
