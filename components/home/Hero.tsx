
"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Hero.module.css";

/**
 * Stained-glass artwork. Rendered twice: once as the glass itself,
 * once (blurred + skewed) as the coloured shadow it casts.
 * Replace this with <Image src="/your-glass-photo.png" /> later if you like.
 */
function GlassArt({ uid }: { uid: string }) {
  return (
    <svg viewBox="0 0 300 300" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={uid}>
          <rect width="300" height="300" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${uid})`} style={{ isolation: "isolate" }}>
        <rect width="300" height="300" fill="#fff" />

        <circle
          cx="105"
          cy="120"
          r="105"
          fill="#17b3c8"
          fillOpacity=".92"
          style={{ mixBlendMode: "multiply" }}
        />

        <circle
          cx="205"
          cy="170"
          r="100"
          fill="#ec3b7c"
          fillOpacity=".92"
          style={{ mixBlendMode: "multiply" }}
        />

        <circle
          cx="130"
          cy="235"
          r="95"
          fill="#f7c614"
          fillOpacity=".95"
          style={{ mixBlendMode: "multiply" }}
        />

        {/* Lead lines */}
        <g
          stroke="#0a0a0a"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        >
          <path d="M90 310 L200 -10" />
          <path d="M160 310 L270 -10" />
        </g>
      </g>

      <path
        d="M3 3H297V297H3Z"
        fill="none"
        stroke="#0a0a0a"
        strokeWidth="6"
      />
    </svg>
  );
}

export default function Hero({ children }: { children?: ReactNode }) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Target / current light position, range -1..1
    let tx = -0.35;
    let ty = -0.4;
    let cx = tx;
    let cy = ty;
    let pointerActive = false;
    let raf = 0;

    const t0 = performance.now();

    const apply = () => {
      el.style.setProperty("--lx", cx.toFixed(3));
      el.style.setProperty("--ly", cy.toFixed(3));
    };

    apply();

    if (reduceMotion) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;

      const rect = el.getBoundingClientRect();

      tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      pointerActive = true;
    };

    const onLeave = () => {
      pointerActive = false;
    };

    const tick = (now: number) => {
      if (!pointerActive) {
        // Idle: the light drifts slowly on its own
        const t = (now - t0) / 1000;

        tx = Math.sin(t * 0.35) * 0.7;
        ty = -0.3 + Math.cos(t * 0.27) * 0.25;
      }

      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;

      apply();

      raf = requestAnimationFrame(tick);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className={styles.hero}
      dir="rtl"
      aria-labelledby="hero-title"
    >
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>نقاشی روی شیشه — دست‌ساز</p>

          <h1 id="hero-title" className={styles.title}>
            نور، رنگ،
            <br />
            شیشه
          </h1>

          <p className={styles.lead}>هر گوشه، یک تکه هنر.</p>

          <div className={styles.actions}>
            <Link href="/shop" className={styles.primary}>
              مشاهده محصولات
              <span aria-hidden="true">←</span>
            </Link>

            <Link href="/custom-order" className={styles.secondary}>
              سفارش اختصاصی
            </Link>
          </div>

          {/* Search input + results coming from page.tsx */}
          {children && (
            <div className={styles.search}>{children}</div>
          )}
        </div>

        <div className={styles.stage}>
          <div className={styles.shadow}>
            <GlassArt uid="sayeh-arch-shadow" />
          </div>

          <div className={styles.glass}>
            <GlassArt uid="sayeh-arch-glass" />
          </div>
        </div>
      </div>

      <ul className={styles.strip}>
        <li>تمام کارها دست‌ساز و یکتا</li>
        <li>سفارش طرح دلخواه</li>
        <li>بسته‌بندی مخصوص شیشه و ارسال به سراسر ایران</li>
      </ul>
    </section>
  );
}