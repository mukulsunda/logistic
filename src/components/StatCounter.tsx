import { useCounter } from '../hooks/useCounter';
import type { LucideIcon } from 'lucide-react';
import './StatCounter.css';

interface StatCounterProps {
  icon: LucideIcon;
  value: number;
  suffix?: string;
  label: string;
  variant?: 'dark' | 'light';
}

export default function StatCounter({
  icon: Icon,
  value,
  suffix = '',
  label,
  variant = 'dark',
}: StatCounterProps) {
  const { count, ref } = useCounter(value, 2200);

  return (
    <div
      ref={ref}
      className={`stat-counter ${variant === 'light' ? 'stat-counter--light' : ''}`}
    >
      <div className="stat-counter__header">
        <Icon size={28} strokeWidth={2} />
        <div className="stat-counter__label">{label}</div>
      </div>
      <div className="stat-counter__value">
        {count.toLocaleString()}{suffix}
      </div>
    </div>
  );
}
