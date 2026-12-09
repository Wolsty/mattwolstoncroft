"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { editorialFont } from "@/lib/fonts";
import { Chips, ContactBand, Hero, TopNav, type NavLink } from "@/components/editorial/Editorial";
import s from "@/components/editorial/editorial.module.css";

export type CaseStudyMeta = {
  title: string;
  metadata: string[];
  status?: string; // e.g., "Shipped", "In Production (Beta)"
};

export type CaseStudyShellProps = {
  meta: CaseStudyMeta;
  /** Hero element under the title; typically a Figure. */
  hero: ReactNode;
  children: ReactNode;
  backHref?: string;
  backLabel?: string;
};

const slug = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);

/**
 * Case-study template in the editorial look: sticky bar with the name and the
 * page's section links (built from its h2s), a grid hero with the title, the
 * hero figure, a reading column, and the dark contact band.
 */
export function CaseStudyShell({ meta, hero, children, backHref = "/", backLabel = "All work" }: CaseStudyShellProps) {
  const body = useRef<HTMLDivElement>(null);
  const [sections, setSections] = useState<NavLink[]>([]);

  useEffect(() => {
    const hs = Array.from(body.current?.querySelectorAll("h2") ?? []);
    const links = hs.map((h) => {
      if (!h.id) h.id = slug(h.textContent ?? "");
      let label = (h.textContent ?? "").replace(/^Decision \d+:\s*/, "");
      if (label.length > 28 && label.includes(":")) label = label.split(":")[0];
      return { href: `#${h.id}`, label };
    });
    setSections(links.filter((l) => l.label.length <= 28).slice(0, 7));
  }, []);

  const eyebrow = meta.status ? `${meta.status} · Case study` : "Case study";

  return (
    <div className={`portfolio ${s.root} ${editorialFont.variable}`}>
      <TopNav nav={sections} aside={{ href: backHref, label: `← ${backLabel === "Back" ? "All work" : backLabel}` }} />
      <main id="main">
        <Hero compact eyebrow={eyebrow} eyebrowIcon="book" title={meta.title}>
          <Chips items={meta.metadata.filter((m) => m !== meta.status)} />
        </Hero>
        <div className={s.container}>
          <div>{hero}</div>
          <article ref={body} className="case-body" style={{ padding: "48px 0 120px" }}>
            {children}
          </article>
        </div>
      </main>
      <ContactBand
        title="Let's connect."
        text="Open to conversations about AI product design, design leadership, and shipping AI features people trust."
        links={[{ href: "/", label: "See all work" }]}
      />
    </div>
  );
}
