import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import CategoriesSection from './components/CategoriesSection';
import CollectionsSection from './components/CollectionsSection';
import ProductDetailsModal from './components/ProductDetailsModal';
import GallerySection from './components/GallerySection';
import WhyChooseSection from './components/WhyChooseSection';
import ContactLocationSection from './components/ContactLocationSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <CategoriesSection onSelectCategory={setActiveCategory} />
        <CollectionsSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onViewProduct={setSelectedProduct}
        />
        <GallerySection />
        <WhyChooseSection />
        <ContactLocationSection />
      </main>
      <Footer onSelectCategory={setActiveCategory} />
      <FloatingWhatsApp />

      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
