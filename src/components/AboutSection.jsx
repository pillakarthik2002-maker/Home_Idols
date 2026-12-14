import React from 'react';
import { FiCheckCircle } from 'react-icons/fi';
import RevealSection from './RevealSection';
import ProductImage from './ProductImage';
import { SITE_CONFIG } from '../data/siteConfig';

const HIGHLIGHTS = [
  'POP idols & decorative showpieces crafted with care',
  'Traditional dolls, animal figurines & teddy bear collections',
  'Direct showroom enquiries from Vijayawada, Andhra Pradesh',
];

export default function AboutSection() {
  return (
    <RevealSection id="about" className="section-padding bg-warm-cream">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-5">
            <div className="hero-visual-frame p-3">
              <div className="hero-visual-inner">
                <ProductImage
                  src="/images/products/traditional-dolls.webp"
                  alt="Traditional Dolls crafted by HOME IDOLS"
                />
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="section-eyebrow">
              <span>About Our Showroom</span>
            </div>
            <h2 className="section-title">Welcome to HOME IDOLS</h2>
            <p
              className="mb-4"
              style={{ color: 'var(--dark-brown-soft)', fontSize: '1.05rem' }}
            >
              HOME IDOLS brings together a beautiful collection of POP idols and
              decorative showpieces. We showcase different designs, creative
              figurines and attractive collections for customers who appreciate
              unique decorative creations.
            </p>

            <div className="d-flex flex-column gap-3 mb-4">
              {HIGHLIGHTS.map((item) => (
                <div key={item} className="d-flex align-items-start gap-2">
                  <FiCheckCircle
                    size={20}
                    className="flex-shrink-0 mt-1"
                    style={{ color: 'var(--champagne-gold-dark)' }}
                  />
                  <span style={{ color: 'var(--dark-brown)' }}>{item}</span>
                </div>
              ))}
            </div>

            <div
              className="p-3 p-md-4 rounded-4"
              style={{
                backgroundColor: 'var(--soft-beige)',
                borderLeft: '4px solid var(--champagne-gold)',
              }}
            >
              <div className="font-display fs-5 fw-semibold">
                “{SITE_CONFIG.tagline}”
              </div>
              <div
                className="small mt-1"
                style={{ color: 'var(--dark-brown-soft)' }}
              >
                {SITE_CONFIG.businessType} • {SITE_CONFIG.locationShort}
              </div>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
