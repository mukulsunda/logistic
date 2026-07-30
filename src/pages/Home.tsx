import { Link } from 'react-router-dom';
import {
  Shield, Globe, Cpu, HeadphonesIcon,
  Truck, Package, WarehouseIcon, ArrowRight,
  TruckIcon, Route, MapPin, Clock,
  ClipboardCheck, Search, PackageCheck, Anchor,
} from 'lucide-react';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import StatCounter from '../components/StatCounter';
import TestimonialCarousel from '../components/TestimonialCarousel';
import SectionReveal from '../components/SectionReveal';
import './Home.css';

const whyUsItems = [
  {
    icon: Shield,
    title: 'Unmatched Reliability',
    desc: 'Every shipment is backed by our 99.8% on-time delivery guarantee, real-time monitoring, and dedicated customer support.',
  },
  {
    icon: Globe,
    title: 'Nationwide Coverage',
    desc: 'Over 200 active routes covering 50+ major cities across North America, with cross-border capabilities into Canada and Mexico.',
  },
  {
    icon: Cpu,
    title: 'Smart Technology',
    desc: 'Our proprietary logistics platform provides real-time tracking, instant quotes, automated alerts, and full shipment visibility.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Dedicated Support',
    desc: 'One dedicated account manager who knows your business. No call centers, no transfers — just direct, expert assistance.',
  },
];

const services = [
  {
    icon: Truck,
    title: 'Full Truckload',
    desc: 'Dedicated truck for your full-volume shipments with direct routing and guaranteed delivery windows.',
  },
  {
    icon: Package,
    title: 'LTL Freight',
    desc: 'Cost-effective shared capacity for smaller shipments without compromising on speed or reliability.',
  },
  {
    icon: PackageCheck,
    title: 'Palletized',
    desc: 'Our specialty — expertly handled palletized cargo with optimized stacking and premium protection.',
  },
  {
    icon: WarehouseIcon,
    title: 'Warehousing',
    desc: 'Strategic warehouse locations for inventory management, cross-docking, and distribution services.',
  },
  {
    icon: Anchor,
    title: 'Texas Drayage',
    desc: 'Specialized port drayage, container transloading, and overweight shipments throughout Texas.',
  },
];

const steps = [
  {
    icon: ClipboardCheck,
    step: '1',
    title: 'Book',
    desc: 'Get an instant quote and schedule your pickup in minutes through our online platform.',
  },
  {
    icon: Search,
    step: '2',
    title: 'Track',
    desc: 'Monitor your shipment in real-time from pickup to delivery with GPS tracking.',
  },
  {
    icon: PackageCheck,
    step: '3',
    title: 'Deliver',
    desc: 'Your freight arrives safely and on time. Receive proof of delivery instantly.',
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <Hero
        title="Freight"
        titleAccent="Forwarding."
        subtitle="Done different. We combine global reach with local expertise to move mountains for your business."
        primaryCta={{ label: 'Let\'s talk logistics', to: '/contact' }}
        showMarquee
      />

      {/* Why Choose Us */}
      <section className="section-light home-why" id="why-choose-us">
        <div className="container">
          <SectionReveal>
            <div className="home-section-header">
              <span className="section-label">Why Choose Us</span>
              <h2>We're Different Because <br /> We Actually <span className="text-accent">Care</span></h2>
              <p className="home-section-subtitle">
                We combine cutting-edge logistics technology with a personal touch that big carriers simply can't match. Internal efficiency, backed by a personal touch for you.
              </p>
            </div>
          </SectionReveal>

          <SectionReveal stagger>
            <div className="home-why__grid">
              {whyUsItems.map((item) => (
                <ServiceCard
                  key={item.title}
                  icon={item.icon}
                  title={item.title}
                  description={item.desc}
                  variant="light"
                />
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Stats */}
      <section className="section-dark home-stats" id="stats">
        <div className="container">
          <SectionReveal>
            <div className="home-section-header home-section-header--dark">
              <h2>Big Enough to Move the World.<br />Small Enough to <span className="text-accent">Care.</span></h2>
            </div>
          </SectionReveal>
          <SectionReveal>
            <div className="home-stats__grid">
              <StatCounter icon={TruckIcon} value={15000} suffix="+" label="Shipments per Year" variant="dark" />
              <StatCounter icon={Route} value={200} suffix="+" label="Active Routes" variant="dark" />
              <StatCounter icon={MapPin} value={50} suffix="+" label="Cities Covered" variant="dark" />
              <StatCounter icon={Clock} value={99} suffix=".8%" label="On-Time Delivery" variant="dark" />
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-light-alt home-services" id="services-overview">
        <div className="container">
          <SectionReveal>
            <div className="home-section-header">
              <span className="section-label">Our Services</span>
              <h2>How We <span className="text-stroke">Move</span></h2>
              <p className="home-section-subtitle">
                From a single pallet to an entire truckload, we have the expertise and infrastructure to handle it all. Ship, plane, train, truck, or a combination.
              </p>
            </div>
          </SectionReveal>

          <SectionReveal stagger>
            <div className="home-services__grid">
              {services.map((s) => (
                <ServiceCard
                  key={s.title}
                  icon={s.icon}
                  title={s.title}
                  description={s.desc}
                  variant="light"
                />
              ))}
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="home-services__cta">
              <Link to="/services" className="btn btn-outline" id="view-all-services">
                Discover our Services
                <ArrowRight size={20} strokeWidth={2.5} />
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-light home-how" id="how-it-works">
        <div className="container">
          <SectionReveal>
            <div className="home-section-header">
              <span className="section-label">How It Works</span>
              <h2>A Fully Transparent Logistics Flow at your <span className="text-accent">Fingertips</span></h2>
            </div>
          </SectionReveal>

          <SectionReveal stagger>
            <div className="home-how__steps">
              {steps.map((s) => (
                <div key={s.step} className="home-how__step flat-card">
                  <div className="home-how__step-number">{s.step}</div>
                  <h3 className="home-how__step-title">{s.title}</h3>
                  <p className="home-how__step-desc">{s.desc}</p>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-dark home-testimonials" id="testimonials-section">
        <div className="container">
          <SectionReveal>
            <div className="home-section-header home-section-header--dark">
              <span className="section-label">Testimonials</span>
              <h2>Trusted <span className="text-stroke">Worldwide</span></h2>
            </div>
          </SectionReveal>
          <SectionReveal>
            <TestimonialCarousel />
          </SectionReveal>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="home-cta" id="cta-banner">
        <div className="container">
          <SectionReveal>
            <h2 className="home-cta__title">Ready to Ship?</h2>
            <p className="home-cta__subtitle">
              Get a free, no-obligation quote in minutes. Our team is standing by to help you move your freight.
            </p>
            <div className="home-cta__actions">
              <Link to="/contact" className="btn btn-primary" id="cta-get-quote">
                Let's Get Down to Business
                <ArrowRight size={20} strokeWidth={2.5} />
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
}
