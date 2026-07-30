import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

interface HeroProps {
  title: string;
  titleAccent?: string;
  subtitle: string;
  primaryCta?: { label: string; to: string };
  secondaryCta?: { label: string; to: string };
  showMarquee?: boolean;
  compact?: boolean;
}

export default function Hero({
  title,
  titleAccent,
  subtitle,
  primaryCta,
  secondaryCta,
  showMarquee = false,
  compact = false,
}: HeroProps) {
  return (
    <section className={`hero ${compact ? 'hero--compact' : ''}`} id="hero">
      <div className="container hero__container">
        <div className="hero__content">
          <h1 className="hero__title">
            {title}
            {titleAccent && (
              <>
                <br />
                <span className="text-stroke">{titleAccent}</span>
              </>
            )}
          </h1>
          
          <div className="hero__bottom-row">
            <p className="hero__subtitle">{subtitle}</p>
            
            {(primaryCta || secondaryCta) && (
              <div className="hero__actions">
                {primaryCta && (
                  <Link to={primaryCta.to} className="btn btn-primary" id="hero-primary-cta">
                    {primaryCta.label}
                    <ArrowRight size={20} strokeWidth={2.5} />
                  </Link>
                )}
                {secondaryCta && (
                  <Link to={secondaryCta.to} className="btn btn-outline" id="hero-secondary-cta">
                    {secondaryCta.label}
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {showMarquee && (
        <div className="hero__marquee">
          <div className="hero__marquee-track">
            <span>FREIGHT FORWARDING DONE DIFFERENT • FULL TRUCKLOAD • LESS THAN TRUCKLOAD • WAREHOUSING • PALLETIZED FREIGHT • </span>
            <span>FREIGHT FORWARDING DONE DIFFERENT • FULL TRUCKLOAD • LESS THAN TRUCKLOAD • WAREHOUSING • PALLETIZED FREIGHT • </span>
          </div>
        </div>
      )}
    </section>
  );
}
