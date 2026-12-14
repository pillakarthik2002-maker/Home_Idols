import React, { useState } from 'react';
import { FiImage } from 'react-icons/fi';

/**
 * Renders a product photograph without cropping, with a clean fallback
 * if the image file has not yet been placed in public/images/products/.
 */
export default function ProductImage({ src, alt, className = '' }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className={`image-missing-fallback ${className}`}>
        <FiImage size={28} className="mb-2" style={{ color: '#AE894E' }} />
        <div className="fw-semibold small">{alt}</div>
        <div className="text-muted mt-1" style={{ fontSize: '0.74rem' }}>
          Awaiting photo: <code>{src}</code>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setHasError(true)}
    />
  );
}
