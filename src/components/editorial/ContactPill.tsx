"use client";

import type { ReactNode } from "react";

/** Opens the site's contact modal (ContactModal listens for "contact:open"). Styled by `.actions button`. */
export function ContactPill({ children }: { children: ReactNode }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event("contact:open"))}>
      {children}
    </button>
  );
}
