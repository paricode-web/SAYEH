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
        <circle cx="105" cy="120" r="105" fill="#17b3c8" fillOpacity=".92" style={{ mixBlendMode: "multiply" }} />
        <circle cx="205" cy="170" r="100" fill="#ec3b7c" fillOpacity=".92" style={{ mixBlendMode: "multiply" }} />
        <circle cx="130" cy="235" r="95" fill="#f7c614" fillOpacity=".95" style={{ mixBlendMode: "multiply" }} />

        {/* lead lines */}
        <g stroke="#0a0a0a" strokeWidth="3" fill="none" strokeLinecap="round">
          {/* two parallel slashes, echoing the logo */}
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

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // target / current light position, range -1..1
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
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      pointerActive = true;
    };
    const onLeave = () => {
      pointerActive = false;
    };

    const tick = (now: number) => {
      if (!pointerActive) {
        // idle: the light drifts slowly on its own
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
    <section ref={rootRef} className={styles.hero} dir="rtl" aria-labelledby="hero-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>ظ†ظ‚ط§ط´غŒ ط±ظˆغŒ ط´غŒط´ظ‡ â€” ط¯ط³طھâ€Œط³ط§ط²</p>

          <h1 id="hero-title" className={styles.title}>
            ظ†ظˆط±طŒ ط±ظ†ع¯طŒ
            <br />
            ط´غŒط´ظ‡
          </h1>

          <p className={styles.lead}>ظ‡ط± ع¯ظˆط´ظ‡طŒ غŒع© طھع©ظ‡ ظ‡ظ†ط±.</p>

          <div className={styles.actions}>
            <Link href="/shop" className={styles.primary}>
              ظ…ط´ط§ظ‡ط¯ظ‡ ظ…ط­طµظˆظ„ط§طھ
              <span aria-hidden="true">â†گ</span>
            </Link>
            <Link href="/custom-order" className={styles.secondary}>
              ط³ظپط§ط±ط´ ط§ط®طھطµط§طµغŒ
            </Link>
          </div>

          {/* search input + results coming from page.tsx */}
          {children && <div className={styles.search}>{children}</div>}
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
        <li>طھظ…ط§ظ… ع©ط§ط±ظ‡ط§ ط¯ط³طھâ€Œط³ط§ط² ظˆ غŒع©طھط§</li>
        <li>ط³ظپط§ط±ط´ ط·ط±ط­ ط¯ظ„ط®ظˆط§ظ‡</li>
        <li>ط¨ط³طھظ‡â€Œط¨ظ†ط¯غŒ ظ…ط®طµظˆطµ ط´غŒط´ظ‡ ظˆ ط§ط±ط³ط§ظ„ ط¨ظ‡ ط³ط±ط§ط³ط± ط§غŒط±ط§ظ†</li>
      </ul>
    </section>
  );
}
