import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowRight, FiMapPin } from 'react-icons/fi';
import ProductImage from './ProductImage';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="section-eyebrow">
              <span>{SITE_CONFIG.businessName} Showroom</span>
            </div>

            <h1 className="hero-heading">
              Discover Beautiful Creations at HOME IDOLS
            </h1>

            <p
              className="lead mb-4"
              style={{ color: 'var(--dark-brown-soft)', fontSize: '1.1rem' }}
            >
              Explore our exclusive collection of beautifully crafted POP idols
              and decorative showpieces. Discover unique designs, attractive
              colours and creative craftsmanship.
            </p>

            <div className="d-flex flex-wrap gap-3 mb-4">
              <a
                href="#collections"
                className="btn btn-showroom-primary d-inline-flex align-items-center gap-2"
              >
                <span>Explore Collections</span>
                <FiArrowRight />
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <FaWhatsapp size={18} />
                <span>Contact on WhatsApp</span>
              </a>
            </div>

            <div
              className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.78)',
                border: '1px solid rgba(198, 163, 106, 0.35)',
                fontSize: '0.88rem',
              }}
            >
              <FiMapPin style={{ color: 'var(--champagne-gold-dark)' }} />
              <span>{SITE_CONFIG.locationShort}</span>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="hero-visual-frame">
              <div className="hero-visual-inner">
                <ProductImage
                  src="/images/products/main-banner.png"
                  alt="Decorative Bear Couple — HOME IDOLS"
                />
              </div>

              <div className="hero-badge-card">
                <div
                  className="small fw-bold text-uppercase"
                  style={{
                    color: 'var(--champagne-gold-dark)',
                    letterSpacing: '0.12em',
                    fontSize: '0.7rem',
                  }}
                >
                  Featured Collection
                </div>
                <div className="fw-semibold" style={{ fontSize: '0.95rem' }}>
                  {SITE_CONFIG.tagline}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
