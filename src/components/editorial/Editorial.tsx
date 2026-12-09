import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { editorialFont } from "@/lib/fonts";
import s from "./editorial.module.css";

import { ContactPill } from "./ContactPill";

export { Shot } from "./Shot";
export { ContactPill };

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

/* ---------- Icons (24px line icons, stroke inherits color) ---------- */

const PATHS: Record<string, ReactNode> = {
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />,
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5z" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  gauge: (
    <>
      <path d="M4 18a8 8 0 1 1 16 0" />
      <path d="m12 14 4-5" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  repeat: <path d="M4 9a7 7 0 0 1 12-3l2 2M20 15a7 7 0 0 1-12 3l-2-2M18 4v4h-4M6 20v-4h4" />,
  video: (
    <>
      <rect x="3" y="6" width="13" height="12" rx="2" />
      <path d="m16 10 5-3v10l-5-3" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  shield: <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  chart: <path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3" />,
  book: <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5" />,
  flask: <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9" />,
  list: <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  arrow: <path d="M7 17 17 7M8 7h9v9" />,
  lightbulb: <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3" />,
};

export type IconName = keyof typeof PATHS;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {PATHS[name]}
    </svg>
  );
}

/* ---------- Page ---------- */

export type NavLink = { href: string; label: string };

/** Sticky top bar: section links on the left, one aside link on the right. */
export function TopNav({ nav, aside }: { nav: NavLink[]; aside?: NavLink }) {
  return (
    <header className={s.nav}>
      <div className={s.navInner}>
        <div className={s.navLeft}>
          <nav className={s.navLinks} aria-label="On this page">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
        </div>
        {aside ? (
          <div className={s.navAside}>
            <Link href={aside.href}>{aside.label}</Link>
          </div>
        ) : null}
      </div>
    </header>
  );
}

export function EditorialPage({ nav, aside, children }: { nav: NavLink[]; aside?: NavLink; children: ReactNode }) {
  return (
    <div className={cx("portfolio", s.root, editorialFont.variable)}>
      <TopNav nav={nav} aside={aside} />
      <main id="main">{children}</main>
    </div>
  );
}

/* ---------- Hero ---------- */

export function Hero({
  eyebrow,
  eyebrowIcon = "spark",
  title,
  lead,
  name,
  compact,
  children,
}: {
  eyebrow: string;
  eyebrowIcon?: IconName;
  title: ReactNode;
  lead?: ReactNode;
  /** Set the title in BL Arctic (the name). */
  name?: boolean;
  /** Shorter hero for case studies. */
  compact?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className={cx(s.hero, compact && s.heroCompact)}>
      <div className={s.grid} aria-hidden />
      <div className={s.container}>
        <Eyebrow icon={eyebrowIcon}>{eyebrow}</Eyebrow>
        <h1 className={cx(s.h1, name && "display", name && s.h1Name)}>{title}</h1>
        {lead ? <p className={s.lead}>{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}

export function Status({ children }: { children: ReactNode }) {
  return (
    <div className={s.status}>
      <span className={s.statusDot} aria-hidden />
      {children}
    </div>
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <p className={s.chips}>
      {items.map((c, i) => (
        <span key={c} style={{ display: "inline-flex", gap: 12 }}>
          {c}
          {i < items.length - 1 ? <span className={s.chipArrow}>·</span> : null}
        </span>
      ))}
    </p>
  );
}

/* ---------- Section pieces ---------- */

export function Section({
  id,
  tone = "white",
  grid = false,
  children,
}: {
  id?: string;
  tone?: "white" | "gray" | "dark" | "night";
  grid?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cx(s.section, tone !== "white" && s[tone])}>
      {grid ? <div className={s.grid} aria-hidden /> : null}
      <div className={s.container}>{children}</div>
    </section>
  );
}

export function Eyebrow({ icon = "spark", children }: { icon?: IconName; children: ReactNode }) {
  return (
    <p className={s.eyebrow}>
      <Icon name={icon} />
      {children}
    </p>
  );
}

export function H2({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return <h2 className={cx(s.h2, wide && s.h2Wide)}>{children}</h2>;
}

export function Intro({ children }: { children: ReactNode }) {
  return <p className={s.intro}>{children}</p>;
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className={s.prose}>{children}</div>;
}

export function Subhead({ children }: { children: ReactNode }) {
  return <h3 className={s.subhead}>{children}</h3>;
}

export function Quote({ children }: { children: ReactNode }) {
  return <blockquote className={s.quote}>{children}</blockquote>;
}

export type Point = { icon: IconName; title: string; body: ReactNode };

export function Points({ items, cols = 2 }: { items: Point[]; cols?: 2 | 3 }) {
  return (
    <div className={cx(s.points, cols === 3 && s.points3)}>
      {items.map((p, i) => (
        <div key={p.title} className={s.point}>
          <span className={s.pointIcon}>
            <Icon name={p.icon} />
          </span>
          <h3 className={s.pointHead}>
            <span className={s.pointNum}>{String(i + 1).padStart(2, "0")}</span>
            {p.title}
          </h3>
          <div className={s.pointBody}>{p.body}</div>
        </div>
      ))}
    </div>
  );
}

export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className={s.stats}>
      {items.map((f) => (
        <div key={f.label} style={{ display: "flex", flexDirection: "column" }}>
          <dt className={s.statLabel} style={{ order: 2 }}>
            {f.label}
          </dt>
          <dd style={{ order: 1, margin: 0 }}>
            <span className={s.statValue}>{f.value}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Prices({ items }: { items: { value: string; unit: string; label: string }[] }) {
  return (
    <div className={s.prices}>
      {items.map((p) => (
        <div key={p.unit} className={s.price}>
          <div className={s.priceValue}>
            {p.value}
            <span className={s.priceUnit}>{p.unit}</span>
          </div>
          <p className={s.priceLabel}>{p.label}</p>
        </div>
      ))}
    </div>
  );
}

export type CardItem = {
  href: string;
  title: string;
  kicker: string;
  text: string;
  tag?: string;
  image?: { src: string; alt: string };
  linkLabel?: string;
};

export function Cards({ items }: { items: CardItem[] }) {
  return (
    <div className={s.cards}>
      {items.map((c) => (
        <Link
          key={c.href}
          href={c.href}
          className={s.card}
          {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
        >
          {c.image ? (
            <div className={s.cardMedia}>
              <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 768px) 560px, 100vw" />
              {c.tag ? <span className={s.cardTag}>{c.tag}</span> : null}
            </div>
          ) : null}
          <div className={s.cardBody}>
            <h3 className={s.cardTitle}>{c.title}</h3>
            <p className={s.cardKicker}>{c.kicker}</p>
            <p className={s.cardText}>{c.text}</p>
            <span className={s.cardLink}>
              {c.linkLabel ?? "Read the case study"} <span aria-hidden>↗</span>
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function Decision({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <div className={s.decision}>
      <Eyebrow icon="lightbulb">{label}</Eyebrow>
      <h3 className={s.decisionTitle}>{title}</h3>
      {children}
    </div>
  );
}

export function Rule() {
  return <div className={s.rule} aria-hidden />;
}

/* ---------- Closing dark band ---------- */

const EMAIL = "wolstoncroft.1@gmail.com";

export function ContactBand({
  eyebrow = "Contact",
  title,
  text,
  links,
}: {
  eyebrow?: string;
  title: string;
  text: ReactNode;
  links?: { href: string; label: string }[];
}) {
  return (
    <section id="contact" className={cx(s.section, s.night)}>
      <div className={s.container}>
        <Eyebrow icon="chat">{eyebrow}</Eyebrow>
        <Image
          src="/images/matt-headshot.jpg"
          alt="Matthew Wolstoncroft"
          width={240}
          height={240}
          className={s.avatar}
        />
        <H2>{title}</H2>
        <Intro>{text}</Intro>
        <div className={s.actions}>
          <ContactPill>Get in touch</ContactPill>
          {links?.map((l) => (
            <Link key={l.href} href={l.href} className={cx(s.btn, s.btnGhost)}>
              {l.label}
            </Link>
          ))}
        </div>
        <div className={s.contactRow}>
          <a href={`mailto:${EMAIL}`}>
            <Icon name="mail" />
            {EMAIL}
          </a>
        </div>
        <div className={s.footer}>
          <span>© {new Date().getFullYear()} Matthew Wolstoncroft</span>
          <span>AI product design engineer · Helena, Montana</span>
        </div>
      </div>
    </section>
  );
}
