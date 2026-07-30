import type { LucideIcon } from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import './ServiceCard.css';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick?: () => void;
  variant?: 'dark' | 'light';
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  onClick,
  variant = 'light',
}: ServiceCardProps) {
  return (
    <div
      className={`service-card ${variant === 'dark' ? 'flat-card--dark' : 'flat-card'}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className="service-card__icon-wrap">
        <Icon size={32} strokeWidth={1.5} />
      </div>
      <h4 className="service-card__title">{title}</h4>
      <p className="service-card__desc">{description}</p>
      {onClick && (
        <div className="service-card__arrow">
          <ArrowRight size={20} strokeWidth={2.5} />
        </div>
      )}
    </div>
  );
}
