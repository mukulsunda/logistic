import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';

const servicesLinks = [
  { label: 'Full Truckload', path: '/services' },
  { label: 'Less Than Truckload', path: '/services' },
  { label: 'Specialized Freight', path: '/services' },
  { label: 'Warehousing', path: '/services' },
  { label: 'Cross-Border', path: '/services' },
];

const companyLinks = [
  { label: 'About Us', path: '/about' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact', path: '/contact' },
  { label: 'Track Shipment', path: '/tracking' },
];

export default function Footer() {
  return (
    <footer className="footer section-dark" id="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <img src="/logo.jpeg" alt="Vessel Vista Logo" className="navbar__logo-img" style={{ filter: 'invert(1)' }} />
              <div className="footer__logo-text">
                <span className="footer__logo-name">Vessel Vista</span>
              </div>
            </Link>
            <p className="footer__desc">
              Next-generation freight forwarding and logistics. Building the future of supply chain management through technology and trust.
            </p>
          </div>

          {/* Links */}
          <div className="footer__links-group">
            <h4 className="footer__heading">Services</h4>
            <div className="footer__links">
              {servicesLinks.map(link => (
                <Link key={link.label} to={link.path} className="footer__link">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="footer__links-group">
            <h4 className="footer__heading">Company</h4>
            <div className="footer__links">
              {companyLinks.map(link => (
                <Link key={link.label} to={link.path} className="footer__link">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="footer__links-group">
            <h4 className="footer__heading">Contact</h4>
            <div className="footer__contact">
              <div className="footer__contact-item">
                <MapPin size={20} />
                <span>Dallas, TX 75207</span>
              </div>
              <div className="footer__contact-item">
                <Phone size={20} />
                <span>(800) 555-0192</span>
              </div>
              <div className="footer__contact-item">
                <Mail size={20} />
                <span>hello@vesselvista.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Vessel Vista. All rights reserved.</p>
          <div className="footer__bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
