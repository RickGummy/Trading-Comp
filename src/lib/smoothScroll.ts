import Lenis from "lenis";

let lenis: Lenis | null = null;

/** Smooths wheel and trackpad scrolling. Touch keeps the device's own scrolling. */
export function startSmoothScroll() {
  lenis = new Lenis({ autoRaf: true, lerp: 0.12 });
  return () => {
    lenis?.destroy();
    lenis = null;
  };
}

export function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  if (lenis) lenis.scrollTo(target, { duration: 1.2, easing: (t) => 1 - (1 - t) ** 4 });
  else target.scrollIntoView();
}
