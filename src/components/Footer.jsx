import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiMapPin } from 'react-icons/fi';
import BrandLogo from './BrandLogo';
import { CATEGORIES } from '../data/catalog';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Collections', href: '#collections' },
  { label: 'Categories', href: '#categories' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer({ onSelectCategory }) {
  const currentYear = new Date().getFullYear();

  const handleCategoryClick = (categoryName) => {
    if (onSelectCategory) {
      onSelectCategory(categoryName);
    }
    const target = document.getElementById('collections');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="showroom-footer">
      <div className="container">
        <div className="row g-4 pb-4">
          <div className="col-lg-4">
            <div className="mb-3">
              <BrandLogo variant="light" showTagline={true} />
            </div>
            <p className="small mb-3" style={{ opacity: 0.82, maxWidth: '340px' }}>
              {SITE_CONFIG.businessType}. Showcasing unique POP idols,
              traditional dolls, animal figurines, teddy bears, and decorative
              showpieces.
            </p>
            <div className="d-flex align-items-center gap-2 small">
              <FiMapPin style={{ color: 'var(--champagne-gold)' }} />
              <span>{SITE_CONFIG.locationShort}</span>
            </div>
          </div>

          <div className="col-6 col-md-4 col-lg-2">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-md-4 col-lg-3">
            <h4 className="footer-heading">Categories</h4>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#collections"
                    onClick={(e) => {
                      e.preventDefault();
                      handleCategoryClick(cat.name);
                    }}
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-md-4 col-lg-3">
            <h4 className="footer-heading">Contact Us</h4>
            <p className="small mb-3" style={{ opacity: 0.82 }}>
              Have a question about our designs, sizes, or pricing? Message us
              directly on WhatsApp.
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <FaWhatsapp size={18} />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>

        <hr style={{ borderColor: 'rgba(198, 163, 106, 0.25)' }} />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 pt-2 small">
          <div style={{ opacity: 0.78 }}>
            © {currentYear} {SITE_CONFIG.businessName}. All rights reserved.
          </div>
          <div style={{ opacity: 0.78 }}>
            {SITE_CONFIG.locationShort}
          </div>
        </div>
      </div>
    </footer>
  );
}
