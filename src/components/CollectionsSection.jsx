import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiEye } from 'react-icons/fi';
import RevealSection from './RevealSection';
import ProductImage from './ProductImage';
import { PRODUCTS, CATEGORIES } from '../data/catalog';
import { buildProductEnquiryUrl } from '../utils/whatsapp';

export default function CollectionsSection({
  activeCategory,
  onCategoryChange,
  onViewProduct,
}) {
  const filterOptions = ['All', ...CATEGORIES.map((c) => c.name)];

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  return (
    <RevealSection id="collections" className="section-padding bg-warm-cream">
      <div className="container">
        <div className="text-center mb-4">
          <div className="section-eyebrow">
            <span>Showroom Catalogue</span>
          </div>
          <h2 className="section-title">Our Collections</h2>
          <p className="section-subtitle mx-auto">
            Browse our original POP idols and decorative showpieces. Select any
            piece to view full dimensions or enquire directly on WhatsApp.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          className="d-flex flex-wrap justify-content-center gap-2 mb-5"
          role="group"
          aria-label="Filter collections by category"
        >
          {filterOptions.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill-btn ${
                activeCategory === cat ? 'active' : ''
              }`}
              onClick={() => onCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {filteredProducts.length === 0 ? (
          <div
            className="text-center p-5 rounded-4 mx-auto"
            style={{
              maxWidth: '580px',
              backgroundColor: 'var(--white)',
              border: '1px solid rgba(198, 163, 106, 0.3)',
            }}
          >
            <h3 className="h4 mb-2">{activeCategory}</h3>
            <p className="mb-4" style={{ color: 'var(--dark-brown-soft)' }}>
              More pieces for this category are being added to the online
              catalogue. You can view all available products or message us on
              WhatsApp for current showroom stock.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-2">
              <button
                type="button"
                className="btn btn-showroom-primary"
                onClick={() => onCategoryChange('All')}
              >
                Show All Products
              </button>
              <a
                href={buildProductEnquiryUrl(activeCategory)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <FaWhatsapp size={17} />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="row g-4">
            {filteredProducts.map((product) => (
              <div className="col-sm-6 col-lg-3" key={product.id}>
                <article className="showroom-card">
                  <div className="product-image-frame">
                    <ProductImage src={product.image} alt={product.name} />
                  </div>

                  <div className="p-3 p-xl-4 d-flex flex-column flex-grow-1">
                    <div className="mb-2">
                      <span className="category-pill">{product.category}</span>
                    </div>

                    <h3 className="h4 fw-bold mb-2">{product.name}</h3>

                    <p
                      className="small mb-3"
                      style={{ color: 'var(--dark-brown-soft)' }}
                    >
                      {product.shortDescription}
                    </p>

                    <div
                      className="rounded-3 px-3 py-2 mb-3 mt-auto"
                      style={{ backgroundColor: 'var(--warm-cream)' }}
                    >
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

                    <div className="d-grid gap-2">
                      <button
                        type="button"
                        className="btn btn-showroom-outline d-inline-flex align-items-center justify-content-center gap-2"
                        onClick={() => onViewProduct(product)}
                      >
                        <FiEye size={16} />
                        <span>View Details</span>
                      </button>

                      <a
                        href={buildProductEnquiryUrl(product.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp"
                      >
                        <FaWhatsapp size={17} />
                        <span>WhatsApp Enquiry</span>
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        )}
      </div>
    </RevealSection>
  );
}
