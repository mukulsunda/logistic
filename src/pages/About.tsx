import { Link } from 'react-router-dom';
import {
  Target, Eye, Users, MapPin, ArrowRight,
  Award, Handshake, Leaf, TrendingUp,
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionReveal from '../components/SectionReveal';
import './About.css';

const values = [
  {
    icon: Award,
    title: 'Excellence',
    desc: 'We pursue the highest standards in every shipment, every interaction, every mile.',
  },
  {
    icon: Handshake,
    title: 'Integrity',
    desc: 'Transparent pricing, honest communication, and accountability define everything we do.',
  },
  {
    icon: Leaf,
    title: 'Sustainability',
    desc: 'Committed to reducing our carbon footprint through optimized routing and modern fleet management.',
  },
  {
    icon: TrendingUp,
    title: 'Innovation',
    desc: 'Constantly evolving our technology and processes to deliver smarter logistics solutions.',
  },
];

const locations = [
  { city: 'Dallas, TX', type: 'Headquarters' },
  { city: 'Chicago, IL', type: 'Regional Hub' },
  { city: 'Atlanta, GA', type: 'Regional Hub' },
  { city: 'Los Angeles, CA', type: 'West Coast Hub' },
  { city: 'Newark, NJ', type: 'East Coast Hub' },
  { city: 'Toronto, ON', type: 'Canada Operations' },
];

export default function About() {
  return (
    <main>
      <Hero
        title="About Us"
        subtitle="Since 2008, we've been redefining freight logistics with a simple philosophy: treat every shipment like it's our own."
        compact
      />

      {/* Story */}
      <section className="section-light about-story" id="our-story">
        <div className="container">
          <SectionReveal>
            <div className="about-story__content">
              <span className="section-label">Our Story</span>
              <h2>Built on the Road.<br />Driven by <span className="text-stroke">Purpose.</span></h2>
              <div className="about-story__text">
                <p>
                  What started as a 12-truck operation in Dallas has grown into one of North America's
                  most trusted freight carriers. But growth has never changed who we are at our core —
                  a company that believes logistics should be simple, transparent, and reliable.
                </p>
                <p>
                  Vessel Vista was built to be different: one point of contact, transparent pricing, 
                  and a commitment to actually doing what we say we'll do. Today, we manage thousands 
                  of shipments across North America, but our core philosophy remains unchanged.
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-dark about-mv" id="mission-vision">
        <div className="container">
          <div className="about-mv__grid">
            <SectionReveal direction="left">
              <div className="about-mv__card flat-card--dark">
                <div className="about-mv__icon">
                  <Target size={40} strokeWidth={1.5} />
                </div>
                <h3>Our Mission</h3>
                <p>
                  To simplify freight logistics for businesses of all sizes by providing reliable,
                  technology-driven shipping solutions with unmatched transparency and personal service.
                </p>
              </div>
            </SectionReveal>
            <SectionReveal direction="right">
              <div className="about-mv__card flat-card--dark">
                <div className="about-mv__icon">
                  <Eye size={40} strokeWidth={1.5} />
                </div>
                <h3>Our Vision</h3>
                <p>
                  To become North America's most trusted freight partner — where every business,
                  regardless of size, has access to world-class logistics technology and service.
                </p>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-light-alt about-values" id="our-values">
        <div className="container">
          <SectionReveal>
            <div className="about-section-header">
              <span className="section-label">Our Values</span>
              <h2>What We <span className="text-accent">Stand For</span></h2>
            </div>
          </SectionReveal>
          <SectionReveal stagger>
            <div className="about-values__grid">
              {values.map((v) => (
                <div key={v.title} className="about-values__card flat-card">
                  <div className="about-values__card-icon">
                    <v.icon size={32} strokeWidth={1.5} />
                  </div>
                  <h4>{v.title}</h4>
                  <p>{v.desc}</p>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Locations */}
      <section className="section-light about-locations" id="locations">
        <div className="container">
          <SectionReveal>
            <div className="about-section-header">
              <span className="section-label">Our Locations</span>
              <h2>Coast to <span className="text-stroke">Coast</span></h2>
            </div>
          </SectionReveal>
          <SectionReveal stagger>
            <div className="about-locations__grid">
              {locations.map((loc) => (
                <div key={loc.city} className="about-locations__card flat-card">
                  <MapPin size={24} strokeWidth={2} className="about-locations__pin" />
                  <h4>{loc.city}</h4>
                  <span className="about-locations__type">{loc.type}</span>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Team CTA */}
      <section className="section-dark about-team-cta" id="join-team">
        <div className="container">
          <SectionReveal>
            <div className="about-team-cta__inner">
              <Users size={64} strokeWidth={1} className="about-team-cta__icon" />
              <h2>Join Our Growing Team</h2>
              <p>We're always looking for passionate people who share our commitment to excellence in logistics.</p>
              <div className="about-team-cta__actions">
                <Link to="/careers" className="btn btn-primary" id="about-careers-cta">
                  View Open Positions
                  <ArrowRight size={20} strokeWidth={2.5} />
                </Link>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
}
