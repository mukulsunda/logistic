import { useState } from 'react';
import {
  Search, Package, MapPin, Truck, CheckCircle,
  Clock, ArrowRight,
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionReveal from '../components/SectionReveal';
import './Tracking.css';

interface TrackingStep {
  status: 'completed' | 'current' | 'pending';
  title: string;
  location: string;
  time: string;
  date: string;
}

const sampleSteps: TrackingStep[] = [
  { status: 'completed', title: 'Shipment Picked Up', location: 'Dallas, TX — Warehouse A', time: '08:30 AM', date: 'Jul 28, 2025' },
  { status: 'completed', title: 'In Transit — Hub', location: 'Memphis, TN — Distribution Center', time: '11:45 PM', date: 'Jul 28, 2025' },
  { status: 'completed', title: 'Departed Hub', location: 'Memphis, TN', time: '03:15 AM', date: 'Jul 29, 2025' },
  { status: 'current', title: 'In Transit', location: 'Nashville, TN — en route to Atlanta', time: '10:20 AM', date: 'Jul 29, 2025' },
  { status: 'pending', title: 'Arrived at Destination Hub', location: 'Atlanta, GA — Distribution Center', time: 'Est. 4:00 PM', date: 'Jul 29, 2025' },
  { status: 'pending', title: 'Out for Delivery', location: 'Atlanta, GA', time: 'Est. 9:00 AM', date: 'Jul 30, 2025' },
  { status: 'pending', title: 'Delivered', location: 'Atlanta, GA — Final Destination', time: 'Est. 12:00 PM', date: 'Jul 30, 2025' },
];

export default function Tracking() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [showResult, setShowResult] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      setShowResult(true);
    }
  };

  return (
    <main>
      <Hero
        title="Track Your"
        titleAccent="Shipment"
        subtitle="Real-time visibility into every mile of your freight's journey. Enter your tracking number to get started."
        compact
      />

      {/* Tracking Form */}
      <section className="section-light tracking-search" id="tracking-search">
        <div className="container">
          <SectionReveal>
            <div className="tracking-search__wrap">
              <form className="tracking-search__form" onSubmit={handleSubmit}>
                <div className="tracking-search__input-wrap">
                  <Search size={20} className="tracking-search__icon" />
                  <input
                    type="text"
                    id="tracking-input"
                    placeholder="Enter tracking number (e.g., PT-2025-84721)"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    className="tracking-search__input"
                  />
                </div>
                <button type="submit" className="btn btn-primary" id="tracking-submit">
                  Track
                  <ArrowRight size={18} />
                </button>
              </form>
              <p className="tracking-search__hint">
                Enter any value and press Track to see a demo tracking result.
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Tracking Result */}
      {showResult && (
        <section className="section-dark-alt tracking-result" id="tracking-result">
          <div className="container">
            <SectionReveal>
              <div className="tracking-result__header">
                <div>
                  <span className="section-label section-label--light">Tracking Details</span>
                  <h2 className="tracking-result__id">
                    {trackingNumber || 'PT-2025-84721'}
                  </h2>
                </div>
                <div className="tracking-result__status">
                  <Truck size={20} />
                  <span>In Transit</span>
                </div>
              </div>

              {/* Summary Cards */}
              <div className="tracking-result__summary">
                <div className="tracking-result__summary-card flat-card--dark">
                  <Package size={18} className="tracking-result__summary-icon" />
                  <div>
                    <div className="tracking-result__summary-label">Origin</div>
                    <div className="tracking-result__summary-value">Dallas, TX</div>
                  </div>
                </div>
                <div className="tracking-result__summary-card flat-card--dark">
                  <MapPin size={18} className="tracking-result__summary-icon" />
                  <div>
                    <div className="tracking-result__summary-label">Destination</div>
                    <div className="tracking-result__summary-value">Atlanta, GA</div>
                  </div>
                </div>
                <div className="tracking-result__summary-card flat-card--dark">
                  <Truck size={18} className="tracking-result__summary-icon" />
                  <div>
                    <div className="tracking-result__summary-label">Service</div>
                    <div className="tracking-result__summary-value">LTL Freight</div>
                  </div>
                </div>
                <div className="tracking-result__summary-card flat-card--dark">
                  <Clock size={18} className="tracking-result__summary-icon" />
                  <div>
                    <div className="tracking-result__summary-label">Est. Delivery</div>
                    <div className="tracking-result__summary-value">Jul 30, 2025</div>
                  </div>
                </div>
              </div>
            </SectionReveal>

            {/* Timeline */}
            <SectionReveal>
              <div className="tracking-timeline">
                {sampleSteps.map((step, i) => (
                  <div
                    key={i}
                    className={`tracking-timeline__step tracking-timeline__step--${step.status}`}
                  >
                    <div className="tracking-timeline__dot">
                      {step.status === 'completed' ? (
                        <CheckCircle size={18} />
                      ) : step.status === 'current' ? (
                        <Truck size={16} />
                      ) : (
                        <div className="tracking-timeline__dot-empty" />
                      )}
                    </div>
                    <div className="tracking-timeline__content">
                      <div className="tracking-timeline__title">{step.title}</div>
                      <div className="tracking-timeline__location">{step.location}</div>
                      <div className="tracking-timeline__time">{step.time} — {step.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </section>
      )}
    </main>
  );
}
