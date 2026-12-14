import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

import { fadeInUp } from '../lib/animations';
import { cn } from '../lib/utils';

export interface IMetricCardProps {
  icon: LucideIcon;
  value: string | number;
  label: string;
  description?: string;
  suffix?: string;
  prefix?: string;
  animated?: boolean;
  className?: string;
  delay?: number;
}

/**
 * Splits a display value such as "90%", "10+", "$5k" or "5:1" into the number to count up to
 * and the text around it. Values with more than one number (e.g. ratios) are not animated.
 */
const parseMetricValue = (
  value: string | number,
): { target: number | null; before: string; after: string; decimals: number } => {
  const text = value.toString().trim();
  const match = /^([^\d]*)(\d+(?:\.\d+)?)([^\d]*)$/.exec(text);
  if (!match) {
    return { target: null, before: '', after: '', decimals: 0 };
  }
  const [, before = '', numberText = '0', after = ''] = match;
  const decimals = numberText.includes('.') ? (numberText.split('.')[1]?.length ?? 0) : 0;
  return { target: Number(numberText), before, after, decimals };
};

export const MetricCard: React.FC<IMetricCardProps> = ({
  icon: Icon,
  value,
  label,
  description,
  suffix = '',
  prefix = '',
  animated = true,
  className = '',
  delay = 0,
}) => {
  const valueRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(valueRef, { once: true, amount: 0.6 });
  const { target, before, after, decimals } = parseMetricValue(value);
  const canAnimate = animated && target !== null && target > 0;

  // Start at the final value so crawlers and no-JS readers always see the real figure,
  // then count up from zero once the card scrolls into view.
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    if (!canAnimate || !isInView || target === null) {
      return undefined;
    }

    const duration = 1600;
    const startTime = performance.now();
    let frame = 0;

    const tick = (now: number): void => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(target * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setCount(null);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [canAnimate, isInView, target]);

  const displayValue =
    count === null || target === null
      ? value.toString()
      : `${before}${count.toFixed(decimals)}${after}`;

  return (
    <motion.div
      className={cn('bg-white p-6 rounded-2xl', className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeInUp}
      transition={{ delay }}
    >
      {/* Header Section */}
      <div className="flex items-center justify-between mb-4">
        <motion.div
          className="w-14 h-14 bg-becc-accent/10 rounded-full flex items-center justify-center"
          whileHover={{ rotate: 360, scale: 1.1 }}
          transition={{ duration: 0.6 }}
        >
          <Icon className="w-6 h-6 text-becc-accent" />
        </motion.div>
        <div className="text-right">
          <motion.div
            ref={valueRef}
            className="text-3xl font-bold tabular-nums"
            style={{ color: 'var(--heading-color)' }}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: delay + 0.3, type: 'spring' }}
          >
            {prefix}
            {displayValue}
            {suffix}
          </motion.div>
        </div>
      </div>

      {/* Info Section */}
      <div>
        <motion.h4
          className="text-lg font-bold mb-1"
          style={{ color: 'var(--heading-color)' }}
          variants={fadeInUp}
          transition={{ delay: delay + 0.1 }}
        >
          {label}
        </motion.h4>
        {description && (
          <motion.p
            className="text-sm leading-relaxed"
            style={{ color: 'var(--default-color)' }}
            variants={fadeInUp}
            transition={{ delay: delay + 0.2 }}
          >
            {description}
          </motion.p>
        )}
      </div>
    </motion.div>
  );
};
