import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Hero from '../components/Hero';
import ContactForm from '../components/ContactForm';
import SectionReveal from '../components/SectionReveal';
import './Contact.css';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['1200 Industrial Blvd, Suite 400', 'Dallas, TX 75207'],
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['(800) 555-0192', '(214) 555-0134'],
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['hello@palletizedtrucking.com', 'quotes@palletizedtrucking.com'],
  },
  {
    icon: Clock,
    title: 'Business Hours',
    lines: ['Mon–Fri: 7:00 AM – 7:00 PM CST', 'Sat: 8:00 AM – 2:00 PM CST'],
  },
];

export default function Contact() {
  return (
    <main>
      <Hero
        title="Get in"
        titleAccent="Touch"
        subtitle="Ready to ship? Have questions? Our logistics experts are standing by to help you find the perfect freight solution."
        compact
      />

      <section className="section-light contact-main" id="contact-main">
        <div className="container">
          <div className="contact-grid">
            {/* Form */}
            <SectionReveal direction="left">
              <div className="contact-form-wrap">
                <h2>Send Us a Message</h2>
                <p className="contact-form-desc">
                  Fill out the form below and we'll get back to you within 24 hours with a detailed response.
                </p>
                <ContactForm />
              </div>
            </SectionReveal>

            {/* Info */}
            <SectionReveal direction="right">
              <div className="contact-info">
                {contactInfo.map((item) => (
                  <div key={item.title} className="contact-info__card flat-card">
                    <div className="contact-info__icon">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <h4 className="contact-info__title">{item.title}</h4>
                      {item.lines.map((line) => (
                        <p key={line} className="contact-info__line">{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="contact-map" id="map">
        <div className="contact-map__inner">
          <div className="contact-map__overlay">
            <MapPin size={40} className="contact-map__pin" />
            <p>1200 Industrial Blvd, Suite 400 — Dallas, TX 75207</p>
          </div>
        </div>
      </section>
    </main>
  );
}
