import React from 'react';
import { FiArrowRight } from 'react-icons/fi';
import RevealSection from './RevealSection';
import ProductImage from './ProductImage';
import { CATEGORIES } from '../data/catalog';

export default function CategoriesSection({ onSelectCategory }) {
  const handleExplore = (categoryName) => {
    if (onSelectCategory) {
      onSelectCategory(categoryName);
    }
    const target = document.getElementById('collections');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <RevealSection id="categories" className="section-padding bg-soft-beige">
      <div className="container">
        <div className="text-center mb-5">
          <div className="section-eyebrow">
            <span>Browse By Theme</span>
          </div>
          <h2 className="section-title">Product Categories</h2>
          <p className="section-subtitle mx-auto">
            Explore our six signature decorative categories designed for homes,
            festive displays, and thoughtful gifting.
          </p>
        </div>

        <div className="row g-4">
          {CATEGORIES.map((category) => (
            <div className="col-sm-6 col-lg-4" key={category.id}>
              <article className="showroom-card">
                <div className="category-image-frame">
                  <ProductImage src={category.image} alt={category.name} />
                </div>
                <div className="p-4 d-flex flex-column flex-grow-1">
                  <h3 className="h4 fw-bold mb-2">{category.name}</h3>
                  <p
                    className="small mb-4 flex-grow-1"
                    style={{ color: 'var(--dark-brown-soft)' }}
                  >
                    {category.description}
                  </p>
                  <div>
                    <button
                      type="button"
                      className="btn btn-showroom-outline d-inline-flex align-items-center gap-2"
                      onClick={() => handleExplore(category.name)}
                    >
                      <span>Explore</span>
                      <FiArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
