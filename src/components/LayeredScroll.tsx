"use client";

import { useEffect } from "react";
import { clearPanels, getPanels, measurePanels, topOf } from "@/lib/panels";
import { startSmoothScroll } from "@/lib/smoothScroll";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Drives the homepage's layered scrolling. Finds elements by data attribute:
 *   data-depth   scene layers; how far each rises over one screen of scrolling
 *   data-hero    sinks back and fades as the first panel covers it
 *   data-settle  brings the scene back to rest as it scrolls in
 *   data-stack   its data-panel children pin and get covered in turn
 * Only opacity and movement change while scrolling, so nothing is redrawn.
 */
export function LayeredScroll() {
  useEffect(() => {
    const animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stopSmoothScroll = animate ? startSmoothScroll() : () => {};

    const scene = document.querySelector<HTMLElement>("[data-scene]");
    const layers = Array.from(document.querySelectorAll<HTMLElement | SVGElement>("[data-depth]"), (el) => ({
      el,
      depth: Number(el.dataset.depth),
    }));
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    const settle = document.querySelector<HTMLElement>("[data-settle]");
    let screen = window.innerHeight;
    let settleStart = Infinity;
    let frame = 0;
    let stillTimer: ReturnType<typeof setTimeout> | undefined;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const progress = clamp(y / screen);
      const lift = progress * clamp((settleStart - y) / screen);

      if (hero) {
        hero.style.opacity = String(clamp(1 - progress * 1.25));
        hero.style.transform = `translate3d(0, ${progress * screen * 0.35}px, 0)`;
      }
      let sceneCovered = false;
      for (const panel of getPanels()) {
        const top = topOf(panel, y);
        if (top <= 0 && top + panel.height >= screen) sceneCovered = true;
        const covered = panel.next ? clamp(1 - topOf(panel.next, y) / screen) : 0;
        panel.el.style.setProperty("--dim", String(covered * 0.6));
      }
      if (scene) scene.style.visibility = sceneCovered ? "hidden" : "";
      if (!sceneCovered) {
        for (const { el, depth } of layers) el.style.translate = `0 ${-lift * depth * screen}px`;
      }
    };

    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
      // The candlesticks hold still during a scroll, to leave it all the power.
      scene?.setAttribute("data-scrolling", "");
      clearTimeout(stillTimer);
      stillTimer = setTimeout(() => scene?.removeAttribute("data-scrolling"), 150);
    };

    const measure = () => {
      screen = window.innerHeight;
      if (settle) settleStart = settle.getBoundingClientRect().top + window.scrollY;
      for (const panel of measurePanels(animate)) {
        if (animate) panel.el.style.top = `${panel.stick}px`;
      }
      if (animate) update();
    };

    // Panels change height when FAQ answers open or fonts load.
    const sizes = new ResizeObserver(measure);
    document.querySelectorAll("[data-panel]").forEach((panel) => sizes.observe(panel));
    measure();
    window.addEventListener("resize", measure);
    if (animate) window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      stopSmoothScroll();
      cancelAnimationFrame(frame);
      clearTimeout(stillTimer);
      sizes.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      clearPanels();
      // The scene lives in the layout, so reset it for the next page.
      scene?.removeAttribute("data-scrolling");
      scene?.style.removeProperty("visibility");
      layers.forEach(({ el }) => el.style.removeProperty("translate"));
    };
  }, []);

  return null;
}
