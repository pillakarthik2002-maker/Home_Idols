import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiGrid, FiLayers, FiPenTool, FiStar } from 'react-icons/fi';
import RevealSection from './RevealSection';
import { WHY_CHOOSE_ITEMS } from '../data/catalog';

const ICON_MAP = {
  sparkles: <FiStar />,
  layers: <FiLayers />,
  palette: <FiPenTool />,
  grid: <FiGrid />,
  whatsapp: <FaWhatsapp />,
};

export default function WhyChooseSection() {
  return (
    <RevealSection className="section-padding bg-warm-cream">
      <div className="container">
        <div className="text-center mb-5">
          <div className="section-eyebrow">
            <span>Our Promise</span>
          </div>
          <h2 className="section-title">Why Choose HOME IDOLS?</h2>
          <p className="section-subtitle mx-auto">
            Thoughtfully crafted POP idols and decorative showpieces backed by
            direct, personal customer communication.
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div className="col-sm-6 col-lg-4" key={item.id}>
              <div className="feature-card">
                <div className="feature-icon-box" aria-hidden="true">
                  {ICON_MAP[item.iconName]}
                </div>
                <h3 className="h4 fw-bold mb-2">{item.title}</h3>
                <p
                  className="mb-0 small"
                  style={{ color: 'var(--dark-brown-soft)' }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
