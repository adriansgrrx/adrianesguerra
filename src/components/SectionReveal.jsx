import React from 'react';

// Keep pre-rendered SSR HTML immediately visible (no baked-in opacity:0) so
// LCP elements paint without waiting for JS hydration and non-JS crawlers
// index all sections cleanly.
export default function SectionReveal({ children }) {
  return <div>{children}</div>;
}
