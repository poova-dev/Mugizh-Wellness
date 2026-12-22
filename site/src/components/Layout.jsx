import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { NAV_LINKS, SITE } from '../data/siteContent';

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="container nav-bar">
          <Link to="/" className="brand-link" aria-label="MUGIZH Home">
            <img
              src="/assets/mugizh-logo.png"
              alt="MUGIZH — Child & Family Development"
              className="brand-logo-img"
            />
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <Link
              to="/book-consultation"
              className="btn btn-orange desktop-cta"
              style={{ fontWeight: 700, padding: '0.62rem 1.25rem', fontSize: '0.86rem' }}
            >
              Book a Consultation
            </Link>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-drawer">
            <div className="container">
              <nav className="mobile-drawer-links" aria-label="Mobile navigation">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
              <Link
                to="/book-consultation"
                className="btn btn-orange"
                style={{ width: '100%', fontWeight: 700 }}
              >
                Book a Consultation
              </Link>
            </div>
          </div>
        )}
      </header>

      <main id="main-content">{children}</main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link to="/" style={{ display: 'inline-block', marginBottom: '0.9rem' }}>
                <img
                  src="/assets/mugizh-logo.png"
                  alt="MUGIZH Logo"
                  style={{
                    height: '64px',
                    width: 'auto',
                    borderRadius: '12px',
                    background: '#fff',
                    padding: '6px 12px',
                    objectFit: 'contain',
                  }}
                />
              </Link>
              <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '0.9rem', maxWidth: '300px' }}>
                <span className="tamil" style={{ color: '#fff', fontWeight: 500 }}>
                  {SITE.brandTamil}
                </span>{' '}
                — {SITE.subtitle}. {SITE.tagline}
              </p>
              <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '0.84rem', marginBottom: 0 }}>
                Integrated developmental programmes, parenting guidance, specialist pathways, school
                partnerships and community learning.
              </p>
            </div>

            <div>
              <h4>Explore</h4>
              <ul className="footer-links">
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/services">Our Services</Link></li>
                <li><Link to="/child-development-therapy">Child Development &amp; Therapy</Link></li>
                <li><Link to="/for-schools">For Schools</Link></li>
                <li><Link to="/programmes">Programmes</Link></li>
                <li><Link to="/resources">Resources &amp; Community</Link></li>
              </ul>
            </div>

            <div>
              <h4>Policies &amp; Support</h4>
              <ul className="footer-links">
                <li><Link to="/book-consultation">Book a Consultation</Link></li>
                <li><Link to="/privacy">Privacy Policy</Link></li>
                <li><Link to="/terms">Consent &amp; Terms</Link></li>
                <li><Link to="/terms#safeguarding">Safeguarding Information</Link></li>
              </ul>
            </div>

            <div>
              <h4>Contact</h4>
              <div className="footer-contact-item">
                <MapPin size={16} aria-hidden="true" />
                <span>{SITE.location}</span>
              </div>
              <div className="footer-contact-item">
                <Phone size={16} aria-hidden="true" />
                <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
              </div>
              <div className="footer-contact-item">
                <Mail size={16} aria-hidden="true" />
                <a href={SITE.emailHref}>{SITE.email}</a>
              </div>
              <div className="footer-contact-item" style={{ marginTop: '0.75rem' }}>
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-orange btn-sm"
                >
                  <MessageCircle size={15} aria-hidden="true" /> WhatsApp Enquiry
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} MUGIZH — Child &amp; Family Development. All rights reserved.</span>
            <span>Parenting with Sri · Community under MUGIZH</span>
          </div>
        </div>
      </footer>

      <a
        href={SITE.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat with MUGIZH on WhatsApp"
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.004 3C8.832 3 3 8.832 3 16.004c0 2.292.598 4.53 1.734 6.502L3 29l6.678-1.704A12.94 12.94 0 0 0 16.004 29C23.172 29 29 23.172 29 16.004S23.172 3 16.004 3Zm0 23.66c-1.99 0-3.94-.535-5.64-1.545l-.404-.24-3.963 1.01 1.057-3.864-.263-.418a10.618 10.618 0 0 1-1.63-5.6c0-5.875 4.78-10.656 10.655-10.656 2.845 0 5.52 1.11 7.532 3.122a10.587 10.587 0 0 1 3.122 7.534c0 5.875-4.78 10.656-10.666 10.656Zm5.845-7.98c-.32-.16-1.894-.935-2.188-1.042-.293-.107-.507-.16-.72.16-.214.32-.827 1.042-1.014 1.255-.187.214-.373.24-.694.08-.32-.16-1.352-.498-2.575-1.589-.952-.85-1.595-1.9-1.782-2.22-.187-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.187.214-.32.32-.534.107-.213.054-.4-.026-.56-.08-.16-.72-1.736-.987-2.377-.26-.624-.524-.54-.72-.55l-.614-.01c-.213 0-.56.08-.854.4-.293.32-1.12 1.095-1.12 2.67s1.147 3.097 1.307 3.31c.16.214 2.257 3.447 5.468 4.834.764.33 1.36.527 1.825.675.767.244 1.465.21 2.017.127.615-.092 1.894-.774 2.16-1.522.267-.747.267-1.388.187-1.522-.08-.133-.293-.213-.614-.373Z" />
        </svg>
        <span className="whatsapp-float-label">WhatsApp</span>
      </a>
    </>
  );
}
