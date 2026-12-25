// Where the homepage's stacked panels are on screen. Positions are calculated from
// one measurement, so nothing has to query the page layout while scrolling.

export type Panel = {
  el: HTMLElement;
  light: boolean;
  /** Distances from the top of the page. `end` is the bottom of its stack. */
  start: number;
  end: number;
  height: number;
  /** Where it pins, relative to the top of the screen. */
  stick: number;
  /** Whether another panel slides over this one. */
  next: Panel | null;
};

let panels: Panel[] = [];

export const getPanels = () => panels;

export function clearPanels() {
  panels = [];
}

export function measurePanels(pin: boolean) {
  const screen = window.innerHeight;
  panels = Array.from(document.querySelectorAll("[data-stack]")).flatMap((stack) => {
    const box = stack.getBoundingClientRect();
    let start = box.top + window.scrollY;
    const end = start + box.height;
    const group = Array.from(stack.querySelectorAll<HTMLElement>("[data-panel]"), (el): Panel => {
      const height = el.getBoundingClientRect().height;
      const panel = {
        el,
        light: el.dataset.panel === "light",
        start,
        end,
        height,
        // Panels taller than the screen scroll to their end before they pin.
        stick: pin ? Math.min(0, screen - height) : -Infinity,
        next: null,
      };
      start += height;
      return panel;
    });
    group.forEach((panel, i) => (panel.next = group[i + 1] ?? null));
    return group;
  });
  return panels;
}

/** The panel's top edge relative to the screen, matching `position: sticky`. */
export function topOf(p: Panel, scrollY: number) {
  return Math.max(p.start - scrollY, Math.min(p.stick, p.end - p.height - scrollY));
}

/** The topmost panel at this height on screen, if any. */
export function panelAt(y: number, scrollY: number) {
  return panels.findLast((p) => {
    const top = topOf(p, scrollY);
    return top <= y && top + p.height > y;
  });
}
