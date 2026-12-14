import React from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

export default function BrandLogo({ variant = 'dark', showTagline = true }) {
  const isLight = variant === 'light';

  return (
    <span className="brand-logo-wrap">
      <span
        className="brand-emblem"
        style={
          isLight
            ? {
                background: 'linear-gradient(135deg, #4B332B, #3D2922)',
                color: '#C6A36A',
                borderColor: '#C6A36A',
              }
            : undefined
        }
        aria-hidden="true"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3C9.5 6.5 8 9.2 8 12a4 4 0 0 0 8 0c0-2.8-1.5-5.5-4-9Z" />
          <path d="M5 13c2.2 0 3.8 1.2 4.5 3-2.3.5-4.1-.6-4.5-3Z" />
          <path d="M19 13c-2.2 0-3.8 1.2-4.5 3 2.3.5 4.1-.6 4.5-3Z" />
          <path d="M6 19.5h12" />
        </svg>
      </span>
      <span className="d-flex flex-column">
        <span
          className="brand-title"
          style={isLight ? { color: '#F8F4ED' } : undefined}
        >
          {SITE_CONFIG.businessName}
        </span>
        {showTagline && (
          <span
            className="brand-subtitle"
            style={isLight ? { color: '#C6A36A' } : undefined}
          >
            {SITE_CONFIG.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
