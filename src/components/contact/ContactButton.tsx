"use client";

/** Opens the site's contact modal (ContactModal listens for "contact:open"). */
export function ContactButton({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("contact:open"))}
      className={className}
      style={{
        background: "var(--fg)",
        color: "var(--bg)",
        padding: "0.85rem 1.4rem",
        borderRadius: 4,
        font: "inherit",
        fontWeight: 600,
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}
