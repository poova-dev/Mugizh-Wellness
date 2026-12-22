import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHero({ eyebrow, eyebrowVariant = '', title, description, breadcrumbs = [], children }) {
  return (
    <section className="page-hero">
      <div className="container">
        {breadcrumbs.length > 0 && (
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {breadcrumbs.map((crumb) => (
              <React.Fragment key={crumb.label}>
                <ChevronRight size={14} aria-hidden="true" />
                {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span>{crumb.label}</span>}
              </React.Fragment>
            ))}
          </nav>
        )}
        <div className="page-hero-content">
          {eyebrow && (
            <span className={`eyebrow ${eyebrowVariant ? `eyebrow-${eyebrowVariant}` : ''}`}>
              {eyebrow}
            </span>
          )}
          <h1>{title}</h1>
          {description && <p>{description}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
