// Motion primitives (ported from the Moto Verify Report project, rebuilt on native browser APIs).
// - Prerender-safe: content is visible in plain HTML; it only starts hidden once main.tsx has set
//   html.js, and content already on screen at first load is never hidden (see useInView).
// - Reduced motion: index.css turns every primitive into a static, fully visible element.
import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { flushSync } from 'react-dom';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// One shared observer for every reveal on the page (cheaper than one observer per element).
let sharedObserver: IntersectionObserver | null = null;
function observeOnce(el: Element) {
  if (typeof IntersectionObserver === 'undefined') {
    el.setAttribute('data-in', '');
    return () => {};
  }
  sharedObserver ??= new IntersectionObserver(
    (entries) => {
      // Batch stagger: only elements arriving together are staggered (in arrival order), so a
      // card scrolled to on its own appears at once instead of waiting for its list index.
      let i = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.style.setProperty('--reveal-delay', `${Math.min(i++ * 70, 350)}ms`);
        el.setAttribute('data-in', '');
        sharedObserver?.unobserve(el);
      }
    },
    // Fire as the first pixel arrives, slightly early, so fast scrolling never lands on blank space.
    { rootMargin: '0px 0px 6% 0px', threshold: 0 }
  );
  sharedObserver.observe(el);
  return () => sharedObserver?.unobserve(el);
}

// On the very first page load, content already on screen is shown as-is (no animation), so the
// prerendered HTML paints immediately and never blinks. After the first client-side navigation,
// newly mounted on-screen content animates in like everything else.
let initialLoad = true;
export function endInitialLoad() {
  initialLoad = false;
}

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** Marks the element with data-in the first time it scrolls into view. */
export function useInView<T extends Element>() {
  const ref = useRef<T | null>(null);
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (initialLoad && el.getBoundingClientRect().top < window.innerHeight) {
      el.setAttribute('data-in', ''); // before paint: no transition, no flash
      return;
    }
    return observeOnce(el);
  }, []);
  return ref;
}

type RevealKind = 'up' | 'fade' | 'scale';

/**
 * Fade-up on scroll. Siblings that enter together are staggered automatically (see observeOnce).
 * Uses a data attribute instead of React state, so revealing costs zero re-renders.
 */
export function Reveal({
  children,
  delay = 0,
  className = '',
  kind = 'up',
  as: Tag = 'div',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  kind?: RevealKind;
  as?: 'div' | 'li' | 'section';
}) {
  void delay; // kept for call-site compatibility; stagger is computed per batch in observeOnce()
  const ref = useInView<HTMLElement>();
  return React.createElement(Tag, { ref, className: `reveal ${className}`.trim(), 'data-reveal': kind }, children);
}

/** Horizontal rule that draws itself from the left when it enters view. */
export function DrawLine({ className = '' }: { className?: string }) {
  const ref = useInView<HTMLDivElement>();
  return <div ref={ref} aria-hidden="true" className={`draw-line ${className}`} />;
}

/**
 * Counts from 0 to `to` once, when visible. Screen readers and prerendered HTML always get the
 * final value; only the visual digits animate.
 */
export function CountUp({ to, suffix = '', duration = 1400, className }: { to: number; suffix?: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const finalText = `${to.toLocaleString('en-US')}${suffix}`;
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return;
    let raf = 0;
    el.textContent = `0${suffix}`;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(2, -10 * t); // expo-out, matches the reveal curve
          el.textContent = `${Math.round(to * (t === 1 ? 1 : eased)).toLocaleString('en-US')}${suffix}`;
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = finalText;
    };
  }, [to, suffix, duration, finalText]);
  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true" className="tabular-nums">{finalText}</span>
      <span className="sr-only">{finalText}</span>
    </span>
  );
}

/**
 * Pulls its child gently toward the pointer (fine pointers only), springing back on leave.
 * Writes transforms directly in a rAF loop: no React renders while the pointer moves.
 */
export function Magnetic({ children, strength = 0.22, className = 'inline-flex' }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return;
    let raf = 0;
    let x = 0, y = 0, tx = 0, ty = 0;
    const loop = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.05 ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = (e.clientX - (r.left + r.width / 2)) * strength;
      ty = (e.clientY - (r.top + r.height / 2)) * strength;
      kick();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      kick();
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
      el.style.transform = '';
    };
  }, [strength]);
  return (
    <span ref={ref} className={`${className} will-change-transform`}>
      {children}
    </span>
  );
}

/** Endless horizontal strip; pauses on hover/focus; becomes a static wrapped list under reduced motion. */
export function Marquee({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`marquee ${className}`}>
      <div className="marquee-track">
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}

/**
 * Runs a route change inside a native View Transition (cross-fade), falling back to an instant
 * update where unsupported or under reduced motion. flushSync makes React commit inside the
 * callback so the browser snapshots the new page, not a half-rendered one.
 */
export function withViewTransition(update: () => void) {
  const doc =
    typeof document !== 'undefined'
      ? (document as Document & {
          startViewTransition?: (cb: () => void) => {
            skipTransition?: () => void;
            ready?: Promise<void>;
            finished?: Promise<void>;
            updateCallbackDone?: Promise<void>;
          };
        })
      : null;
  if (!doc?.startViewTransition || prefersReducedMotion() || document.visibilityState !== 'visible') {
    update();
    return;
  }
  // The browser runs the callback once it has captured a frame of the old page. If no frame comes
  // (tab backgrounded mid-click, throttled renderer), never leave the URL and the page out of sync:
  // after 400ms skip the animation and swap the page directly.
  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    flushSync(update);
  };
  const transition = doc.startViewTransition(run);
  // A skipped/aborted transition rejects these; that's expected, not an error worth logging.
  for (const p of [transition.ready, transition.finished, transition.updateCallbackDone]) p?.catch(() => {});
  window.setTimeout(() => {
    if (done) return;
    transition.skipTransition?.();
    run();
  }, 400);
}

/** Renders a stat like "59 / 59" or "100%" with the leading number counting up; other text is static. */
export function AnimatedStat({ value }: { value: string }) {
  const m = /^(\d+)((?: \/ \d+)|%)?$/.exec(value.trim());
  if (!m || Number(m[1]) === 0) return <>{value}</>;
  return (
    <>
      <CountUp to={Number(m[1])} />
      {m[2] ?? ''}
    </>
  );
}
