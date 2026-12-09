"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import s from "./editorial.module.css";

/** A framed screenshot with caption. Click to view full size; Esc or click to close. */
export function Shot({
  src,
  alt,
  caption,
  width = 2800,
  height = 1600,
  priority,
}: {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <figure className={s.shot}>
      <button type="button" className={s.shotFrame} onClick={() => setOpen(true)} aria-label={`Enlarge: ${alt}`}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(min-width: 1152px) 1104px, 100vw"
          priority={priority}
        />
      </button>
      {caption ? <figcaption className={s.shotCaption}>{caption}</figcaption> : null}
      {open ? (
        <div className={s.lightbox} role="dialog" aria-modal="true" aria-label={alt} onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} />
        </div>
      ) : null}
    </figure>
  );
}
