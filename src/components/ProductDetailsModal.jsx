import React, { useEffect } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiX } from 'react-icons/fi';
import ProductImage from './ProductImage';
import { buildProductEnquiryUrl } from '../utils/whatsapp';

export default function ProductDetailsModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="showroom-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="showroom-modal-dialog p-3 p-md-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div>
            <span className="category-pill">{product.category}</span>
          </div>
          <button
            type="button"
            className="btn btn-light rounded-circle p-2 lh-1"
            onClick={onClose}
            aria-label="Close product details"
            style={{ border: '1px solid rgba(61, 41, 34, 0.15)' }}
          >
            <FiX size={20} />
          </button>
        </div>

        <div className="row g-4 align-items-center">
          <div className="col-md-6">
            <div
              className="product-image-frame rounded-4"
              style={{ border: '1px solid rgba(198, 163, 106, 0.3)' }}
            >
              <ProductImage src={product.image} alt={product.name} />
            </div>
          </div>

          <div className="col-md-6">
            <h2 id="product-modal-title" className="h2 fw-bold mb-2">
              {product.name}
            </h2>

            <p
              className="mb-4"
              style={{ color: 'var(--dark-brown-soft)', fontSize: '0.98rem' }}
            >
              {product.fullDescription}
            </p>

            <div
              className="rounded-4 p-3 mb-4"
              style={{
                backgroundColor: 'var(--warm-cream)',
                border: '1px solid rgba(198, 163, 106, 0.25)',
              }}
            >
              <div className="spec-row">
                <span className="spec-label">Category</span>
                <span className="spec-value">{product.category}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Height</span>
                <span className="spec-value">{product.height}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Width</span>
                <span className="spec-value">{product.width}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Material</span>
                <span className="spec-value">{product.material}</span>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <a
                href={buildProductEnquiryUrl(product.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp flex-grow-1"
              >
                <FaWhatsapp size={19} />
                <span>WhatsApp Enquiry</span>
              </a>
              <button
                type="button"
                className="btn btn-showroom-outline"
                onClick={onClose}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
