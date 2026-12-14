import React, { useEffect, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from 'react-icons/fi';
import RevealSection from './RevealSection';
import ProductImage from './ProductImage';
import { PRODUCTS } from '../data/catalog';

export default function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedItem =
    selectedIndex !== null ? PRODUCTS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % PRODUCTS.length);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex(
          (prev) => (prev - 1 + PRODUCTS.length) % PRODUCTS.length
        );
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedIndex]);

  return (
    <RevealSection id="gallery" className="section-padding bg-soft-beige">
      <div className="container">
        <div className="text-center mb-5">
          <div className="section-eyebrow">
            <span>Visual Showcase</span>
          </div>
          <h2 className="section-title">Product Gallery</h2>
          <p className="section-subtitle mx-auto">
            Click any photograph to view a larger close-up in our showroom
            lightbox.
          </p>
        </div>

        <div className="row g-4">
          {PRODUCTS.map((item, idx) => (
            <div className="col-sm-6 col-lg-3" key={item.id}>
              <div
                className="gallery-tile"
                role="button"
                tabIndex={0}
                aria-label={`View ${item.name} in lightbox`}
                onClick={() => setSelectedIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedIndex(idx);
                  }
                }}
              >
                <ProductImage src={item.image} alt={item.name} />
                <div className="gallery-overlay">
                  <div>
                    <div className="fw-semibold small">{item.name}</div>
                    <div style={{ fontSize: '0.74rem', opacity: 0.85 }}>
                      {item.category}
                    </div>
                  </div>
                  <FiMaximize2 size={18} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="showroom-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedItem.name} lightbox`}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h3 className="h4 fw-bold mb-0">{selectedItem.name}</h3>
                <div
                  className="small"
                  style={{ color: 'var(--dark-brown-soft)' }}
                >
                  {selectedItem.category} • {selectedIndex + 1} of{' '}
                  {PRODUCTS.length}
                </div>
              </div>
              <button
                type="button"
                className="btn btn-light rounded-circle p-2 lh-1"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                style={{ border: '1px solid rgba(61, 41, 34, 0.15)' }}
              >
                <FiX size={20} />
              </button>
            </div>

            <div className="lightbox-img-wrap">
              <ProductImage src={selectedItem.image} alt={selectedItem.name} />
            </div>

            <div className="d-flex justify-content-between align-items-center mt-3">
              <button
                type="button"
                className="btn btn-showroom-outline d-inline-flex align-items-center gap-1"
                onClick={() =>
                  setSelectedIndex(
                    (prev) => (prev - 1 + PRODUCTS.length) % PRODUCTS.length
                  )
                }
              >
                <FiChevronLeft />
                <span>Previous</span>
              </button>

              <button
                type="button"
                className="btn btn-showroom-outline d-inline-flex align-items-center gap-1"
                onClick={() =>
                  setSelectedIndex((prev) => (prev + 1) % PRODUCTS.length)
                }
              >
                <span>Next</span>
                <FiChevronRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </RevealSection>
  );
}
