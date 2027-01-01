"use client";

import { useEffect, useRef } from "react";

const TRAIL = 7;
// Moon er crater
const CRATERS = [
  "radial-gradient(circle at 7px 8px, #64748b 2px, #f8fafc 3.5px, transparent 4px)",
  "radial-gradient(circle at 21px 16px, #64748b 3px, #e2e8f0 4.5px, transparent 5px)",
  "radial-gradient(circle at 27px 5px, #94a3b8 1.5px, transparent 2.5px)",
  "radial-gradient(circle at 11px 19px, #94a3b8 1.5px, transparent 2.5px)",
].join(",");

/** 3D full moon cursor with a short stardust trail. */
export function CosmicCursor() {
  const root = useRef<HTMLDivElement>(null);
  const system = useRef<HTMLDivElement>(null);
  const moon = useRef<HTMLSpanElement>(null);
  const halo = useRef<HTMLSpanElement>(null);
  const trail = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    // Mouse nei (mobile/tablet) ba reduced motion hole normal cursor thakbe
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = root.current!;
    const html = document.documentElement;
    const mouse = { x: -100, y: -100 };
    const prev = { x: -100, y: -100 };
    const tilt = { x: 0, y: 0 };
    const dots = Array.from({ length: TRAIL }, () => ({ x: -100, y: -100 }));
    let spin = 0, angle = 0, scale = 1, hover = false, down = false, visible = false, raf = 0;

    const show = (v: boolean) => {
      visible = v;
      el.style.opacity = v ? "1" : "0";
      html.classList.toggle("cosmic-cursor", v);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return show(false);
      const t = e.target as Element;
      // Input field e normal text cursor dorkar
      if (t.closest("input, textarea, select, [contenteditable='true']")) return show(false);
      if (!visible) {
        prev.x = e.clientX;
        prev.y = e.clientY;
        dots.forEach((d) => { d.x = e.clientX; d.y = e.clientY; });
        show(true);
      }
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      hover = !!t.closest("a, button, [role='button'], .cursor-pointer");
    };
    const onDown = () => (down = true);
    const onUp = () => (down = false);
    const onLeave = () => show(false);

    const loop = () => {
      const vx = mouse.x - prev.x;
      const vy = mouse.y - prev.y;
      prev.x = mouse.x;
      prev.y = mouse.y;

      // Mouse er speed onujayi 3D tilt
      const clamp = (n: number) => Math.max(-35, Math.min(35, n));
      tilt.x += (clamp(-vy * 1.5) - tilt.x) * 0.12;
      tilt.y += (clamp(vx * 1.5) - tilt.y) * 0.12;
      scale += ((down ? 0.8 : hover ? 1.2 : 1) - scale) * 0.18;

      el.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      system.current!.style.transform =
        `perspective(300px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${scale})`;
      // Mouse joto druto, moon toto druto ghure
      spin = (spin + 0.25 + Math.min(Math.hypot(vx, vy) * 0.08, 2)) % 32;
      angle = (angle + (hover ? 7 : 2.5)) % 360;
      moon.current!.style.backgroundPosition = `${spin}px 0`;
      halo.current!.style.transform = `rotate(${angle}deg)`;

      // Link/button er upor glow
      el.style.filter = hover ? "drop-shadow(0 0 8px #22d3ee)" : "drop-shadow(0 0 4px #2563eb)";

      let lead = mouse;
      dots.forEach((d, i) => {
        d.x += (lead.x - d.x) * 0.45;
        d.y += (lead.y - d.y) * 0.45;
        lead = d;
        const s = trail.current[i];
        if (!s) return;
        s.style.transform = `translate3d(${d.x}px, ${d.y}px, 0) scale(${1 - i / TRAIL})`;
        s.style.opacity = visible && Math.hypot(mouse.x - d.x, mouse.y - d.y) > 8
          ? String(0.7 * (1 - i / TRAIL)) : "0";
      });

      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    html.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      html.removeEventListener("pointerleave", onLeave);
      html.classList.remove("cosmic-cursor");
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none">
      {Array.from({ length: TRAIL }, (_, i) => (
        <span
          key={i}
          ref={(n) => { trail.current[i] = n; }}
          className="fixed left-0 top-0 z-[2147483646] -ml-0.5 -mt-0.5 h-1 w-1 rounded-full bg-sky-400 opacity-0 shadow-[0_0_8px_#38bdf8]"
        />
      ))}

      <div ref={root} className="fixed left-0 top-0 z-[2147483647] opacity-0">
        <div ref={system} className="relative [transform-style:preserve-3d]">
          {/* Moon er charpashe ghurte thaka light ring */}
          <span
            ref={halo}
            className="absolute -left-[18px] -top-[18px] h-6 w-6 rounded-full bg-[conic-gradient(transparent_30%,#38bdf8_75%,#e0f2fe,transparent)] [mask-image:radial-gradient(closest-side,transparent_82%,#000_86%)]"
          />
          {/* Gol 3D moon: crater gulo sorte thake. Center = click point */}
          <span
            ref={moon}
            className="absolute -left-3.5 -top-3.5 h-4 w-4 overflow-hidden rounded-full"
            style={{ backgroundImage: CRATERS, backgroundColor: "#bfdbfe", backgroundSize: "32px 24px" }}
          >
            <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_28%,rgba(255,255,255,0.55),transparent_35%,rgba(2,6,23,0.3)_68%,rgba(2,6,23,0.8))]" />
          </span>
        </div>
      </div>
    </div>
  );
}