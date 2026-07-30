import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Home, Package, MapPin, Phone } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/services', label: 'Services' },
  { path: '/about', label: 'About' },
  { path: '/tracking', label: 'Tracking' },
  { path: '/careers', label: 'Careers' },
  { path: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileOpen]);

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`} id="main-nav">
        <div className="container">
          <div className="navbar__inner">
            <Link to="/" className="navbar__logo" onClick={() => setIsMobileOpen(false)}>
              <img src="/logo.jpeg" alt="Vessel Vista" className="navbar__logo-img" />
              <div className="navbar__logo-text">
                <span className="navbar__logo-name">Vessel Vista</span>
              </div>
            </Link>

            <button
              className="navbar__toggle"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label="Toggle navigation"
              id="mobile-menu-btn"
            >
              {isMobileOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

            <div className={`navbar__links ${isMobileOpen ? 'navbar__links--open' : ''}`}>
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`navbar__link ${location.pathname === link.path ? 'navbar__link--active' : ''}`}
                  onClick={() => setIsMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                className="btn btn-primary navbar__cta-mobile"
                onClick={() => setIsMobileOpen(false)}
              >
                Get a Quote
              </Link>
            </div>

            <Link to="/contact" className="btn btn-primary navbar__cta" id="nav-cta">
              Get a Quote
            </Link>
          </div>
        </div>

        {isMobileOpen && (
          <div className="navbar__overlay" onClick={() => setIsMobileOpen(false)} />
        )}
      </nav>

      {/* Bottom Navigation for Mobile */}
      <div className="navbar__bottom">
        <Link to="/" className={`navbar__bottom-item ${location.pathname === '/' ? 'active' : ''}`}>
          <Home size={24} />
          <span>Home</span>
        </Link>
        <Link to="/services" className={`navbar__bottom-item ${location.pathname === '/services' ? 'active' : ''}`}>
          <Package size={24} />
          <span>Services</span>
        </Link>
        <Link to="/tracking" className={`navbar__bottom-item ${location.pathname === '/tracking' ? 'active' : ''}`}>
          <MapPin size={24} />
          <span>Tracking</span>
        </Link>
        <Link to="/contact" className={`navbar__bottom-item ${location.pathname === '/contact' ? 'active' : ''}`}>
          <Phone size={24} />
          <span>Contact</span>
        </Link>
      </div>
    </>
  );
}
