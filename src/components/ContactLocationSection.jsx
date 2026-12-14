import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiClock, FiMapPin, FiNavigation } from 'react-icons/fi';
import RevealSection from './RevealSection';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function ContactLocationSection() {
  return (
    <RevealSection id="contact" className="section-padding bg-soft-beige">
      <div className="container">
        <div className="text-center mb-5">
          <div className="section-eyebrow">
            <span>Visit or Connect</span>
          </div>
          <h2 className="section-title">Showroom & Location</h2>
          <p className="section-subtitle mx-auto">
            Reach out on WhatsApp for product enquiries, dimensions, and
            pricing, or visit us in Vijayawada, Andhra Pradesh.
          </p>
        </div>

        <div className="row g-4 align-items-stretch">
          <div className="col-lg-5">
            <div
              className="p-4 p-md-5 rounded-4 h-100 d-flex flex-column justify-content-between"
              style={{
                backgroundColor: 'var(--white)',
                border: '1px solid rgba(198, 163, 106, 0.32)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div>
                <h3 className="h3 fw-bold mb-1">{SITE_CONFIG.businessName}</h3>
                <p
                  className="small mb-4"
                  style={{ color: 'var(--champagne-gold-dark)' }}
                >
                  {SITE_CONFIG.businessType}
                </p>

                <div className="d-flex align-items-start gap-3 mb-4">
                  <div
                    className="rounded-circle p-2 flex-shrink-0"
                    style={{
                      backgroundColor: 'var(--warm-cream)',
                      color: 'var(--dark-brown)',
                    }}
                  >
                    <FiMapPin size={20} />
                  </div>
                  <div>
                    <div className="fw-semibold">Location</div>
                    <div
                      className="small"
                      style={{ color: 'var(--dark-brown-soft)' }}
                    >
                      {SITE_CONFIG.locationShort}
                    </div>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3 mb-4">
                  <div
                    className="rounded-circle p-2 flex-shrink-0"
                    style={{
                      backgroundColor: 'var(--warm-cream)',
                      color: 'var(--dark-brown)',
                    }}
                  >
                    <FiClock size={20} />
                  </div>
                  <div>
                    <div className="fw-semibold">Direct Enquiries</div>
                    <div
                      className="small"
                      style={{ color: 'var(--dark-brown-soft)' }}
                    >
                      Message us on WhatsApp anytime for product availability,
                      pricing, and available sizes.
                    </div>
                  </div>
                </div>
              </div>

              <div className="d-grid gap-2 pt-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <FaWhatsapp size={19} />
                  <span>Contact on WhatsApp</span>
                </a>

                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-showroom-outline d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <FiNavigation size={16} />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="map-frame-wrap bg-white">
              <iframe
                title="HOME IDOLS Location — Vijayawada, Andhra Pradesh, India"
                src={SITE_CONFIG.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '360px', display: 'block' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
