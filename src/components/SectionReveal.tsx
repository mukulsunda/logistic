import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right' | 'scale';
  stagger?: boolean;
  threshold?: number;
}

export default function SectionReveal({
  children,
  className = '',
  direction = 'up',
  stagger = false,
  threshold = 0.15,
}: SectionRevealProps) {
  const { ref, isRevealed } = useScrollReveal(threshold);

  const directionClass = {
    up: 'reveal',
    left: 'reveal-left',
    right: 'reveal-right',
    scale: 'reveal-scale',
  }[direction];

  const classes = [
    stagger ? 'stagger-children' : directionClass,
    isRevealed ? 'revealed' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={ref} className={classes}>
      {children}
    </div>
  );
}
