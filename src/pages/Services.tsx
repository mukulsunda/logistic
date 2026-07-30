import { Link } from 'react-router-dom';
import {
  Truck, Package, PackageCheck, WarehouseIcon, Anchor,
  ArrowRight,
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionReveal from '../components/SectionReveal';
import './Services.css';

const services = [
  {
    id: 'ftl',
    icon: Truck,
    title: 'Full Truckload',
    tagline: 'Maximum Efficiency',
    description:
      'When you need an entire trailer for your shipment, our FTL service provides dedicated trucks with direct routing. No stops, no sharing — your freight moves straight from origin to destination.',
    features: [
      'Dedicated dry van, flatbed, or refrigerated trailers',
      'Direct point-to-point routing for fastest transit',
      'Capacity for up to 45,000 lbs per shipment',
    ],
  },
  {
    id: 'ltl',
    icon: Package,
    title: 'LTL Freight',
    tagline: 'Cost-Effective',
    description:
      'Ship smarter, not harder. Our LTL service lets you share trailer space with other shippers, so you only pay for the space you use — without sacrificing speed or reliability.',
    features: [
      'Pay only for the space you need',
      'Optimized hub-and-spoke routing',
      'Residential and commercial delivery options',
    ],
  },
  {
    id: 'palletized',
    icon: PackageCheck,
    title: 'Palletized Cargo',
    tagline: 'Expert Handling',
    description:
      'Palletized freight is our specialty. We\'ve built our entire operation around the science of moving palletized cargo safely and efficiently. From optimal stacking patterns to specialized handling, we treat every pallet like it matters.',
    features: [
      'Expert pallet stacking and load optimization',
      'Premium shrink-wrapping and protection',
      'Damage-free guarantee on properly palletized cargo',
    ],
  },
  {
    id: 'warehousing',
    icon: WarehouseIcon,
    title: 'Warehousing',
    tagline: 'Strategic Storage',
    description:
      'Extend your supply chain with our strategically located warehouse facilities. From short-term cross-docking to long-term inventory management, we keep your products moving.',
    features: [
      'Over 500,000 sq ft of warehouse space nationwide',
      'Cross-docking for rapid redistribution',
      'Pick, pack, and ship fulfillment services',
    ],
  },
  {
    id: 'drayage',
    icon: Anchor,
    title: 'Texas Drayage & Heavy Haul',
    tagline: 'Port-to-Door Specialists',
    description:
      'We specialize in drayage, container transloading, and overweight shipments throughout Texas. Whether you are moving cargo through the Port of Houston or require specialized permits for heavy hauls, our expert team manages the complex logistics so you don\'t have to.',
    features: [
      'Port of Houston & Texas Gulf Coast drayage',
      'Seamless cross-docking and container transloading',
      'Overweight and specialized freight permits secured',
    ],
  },
];

export default function Services() {
  return (
    <main>
      <Hero
        title="Our"
        titleAccent="Services"
        subtitle="Comprehensive freight solutions built for your business. Ship, plane, train, truck, or a combination."
        compact
      />

      <section className="section-light services-list" id="services-list">
        <div className="container">
          {services.map((service, index) => (
            <SectionReveal key={service.id} direction={index % 2 === 0 ? 'left' : 'right'}>
              <div className="services-item" id={service.id}>
                <div className="services-item__content">
                  <span className="section-label">{service.tagline}</span>
                  <h2 className="services-item__title">{service.title}</h2>
                  <p className="services-item__desc">{service.description}</p>
                  
                  <ul className="services-item__features">
                    {service.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>

                  <Link to="/contact" className="btn btn-primary" id={`cta-${service.id}`}>
                    Request a Quote
                    <ArrowRight size={20} strokeWidth={2.5} />
                  </Link>
                </div>
                <div className="services-item__visual flat-card">
                  <service.icon size={120} strokeWidth={1} className="services-item__card-icon" />
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark services-cta" id="services-cta">
        <div className="container">
          <SectionReveal>
            <div className="services-cta__inner">
              <h2>Not Sure Which Service Fits?</h2>
              <p>Our logistics experts will analyze your shipping needs and recommend the most cost-effective solution.</p>
              <Link to="/contact" className="btn btn-primary" id="services-contact-cta">
                Talk to an Expert
                <ArrowRight size={20} strokeWidth={2.5} />
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
}
