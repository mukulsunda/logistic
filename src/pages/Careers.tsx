import { Link } from 'react-router-dom';
import {
  ArrowRight, Heart, TrendingUp, Users, Globe,
  MapPin, Briefcase, Clock,
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionReveal from '../components/SectionReveal';
import './Careers.css';

const perks = [
  { icon: Heart, title: 'Health & Wellness', desc: 'Comprehensive medical, dental, and vision insurance for you and your family.' },
  { icon: TrendingUp, title: 'Growth & Development', desc: 'Annual learning budget, mentorship programs, and clear career advancement paths.' },
  { icon: Users, title: 'Team Culture', desc: 'Collaborative environment with regular team events, offsites, and recognition programs.' },
  { icon: Globe, title: 'Flexible Work', desc: 'Hybrid work options, generous PTO, and work-from-anywhere weeks.' },
];

const openPositions = [
  {
    title: 'Senior Logistics Coordinator',
    department: 'Operations',
    location: 'Dallas, TX',
    type: 'Full-time',
  },
  {
    title: 'Account Manager — Enterprise',
    department: 'Sales',
    location: 'Chicago, IL',
    type: 'Full-time',
  },
  {
    title: 'Full Stack Developer',
    department: 'Technology',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    title: 'Fleet Operations Manager',
    department: 'Operations',
    location: 'Atlanta, GA',
    type: 'Full-time',
  },
  {
    title: 'Customer Success Specialist',
    department: 'Support',
    location: 'Dallas, TX',
    type: 'Full-time',
  },
  {
    title: 'Data Analyst — Supply Chain',
    department: 'Technology',
    location: 'Remote',
    type: 'Full-time',
  },
];

export default function Careers() {
  return (
    <main>
      <Hero
        title="Build Your"
        titleAccent="Career With Us"
        subtitle="Join a team that's redefining freight logistics. We're growing fast and looking for passionate people who want to make an impact."
        primaryCta={{ label: 'View Open Positions', to: '#positions' }}
        compact
      />

      {/* Culture */}
      <section className="section-light careers-culture" id="culture">
        <div className="container">
          <SectionReveal>
            <div className="careers-section-header">
              <span className="section-label">Life at Vessel Vista</span>
              <h2>Why People <span className="text-gradient">Love Working Here</span></h2>
              <p className="careers-section-subtitle">
                We believe great logistics starts with great people. That's why we invest heavily
                in our team's happiness, growth, and success.
              </p>
            </div>
          </SectionReveal>

          <SectionReveal stagger>
            <div className="careers-perks__grid">
              {perks.map((perk) => (
                <div key={perk.title} className="careers-perks__card flat-card">
                  <div className="careers-perks__icon">
                    <perk.icon size={24} />
                  </div>
                  <h4>{perk.title}</h4>
                  <p>{perk.desc}</p>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section-dark careers-positions" id="positions">
        <div className="container">
          <SectionReveal>
            <div className="careers-section-header careers-section-header--dark">
              <span className="section-label section-label--light">Open Positions</span>
              <h2>Join Our <span className="text-gradient">Growing Team</span></h2>
            </div>
          </SectionReveal>

          <SectionReveal stagger>
            <div className="careers-positions__list">
              {openPositions.map((pos) => (
                <div key={pos.title} className="careers-positions__card flat-card--dark">
                  <div className="careers-positions__info">
                    <h3 className="careers-positions__title">{pos.title}</h3>
                    <div className="careers-positions__meta">
                      <span className="careers-positions__tag">
                        <Briefcase size={14} />
                        {pos.department}
                      </span>
                      <span className="careers-positions__tag">
                        <MapPin size={14} />
                        {pos.location}
                      </span>
                      <span className="careers-positions__tag">
                        <Clock size={14} />
                        {pos.type}
                      </span>
                    </div>
                  </div>
                  <Link to="/contact" className="btn btn-primary careers-positions__apply">
                    Apply
                    <ArrowRight size={16} />
                  </Link>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section-light careers-cta" id="careers-cta">
        <div className="container">
          <SectionReveal>
            <div className="careers-cta__inner">
              <h2>Don't See the Right Fit?</h2>
              <p>
                We're always looking for talented individuals. Send us your resume and
                we'll keep you in mind for future opportunities.
              </p>
              <Link to="/contact" className="btn btn-primary" id="careers-contact-cta">
                Get in Touch
                <ArrowRight size={18} />
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
}
