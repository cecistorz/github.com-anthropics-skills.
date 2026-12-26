/**
 * Turns a leaf of the paper edition. The page is cut into nested vertical strips; each one rotates from the
 * strip before it, which is what makes the paper bend. A desktop reader sees a spread, a phone one page at a time.
 * Visibility is set on the elements themselves, so without JavaScript every page simply stays on show.
 */
const STRIPS = 12;
const DURATION_MS = 1100;

export type LeafTurn = { goTo: (index: number) => void; next: () => void; previous: () => void; destroy: () => void };

const nextFrame = () => new Promise<number>((done) => requestAnimationFrame(done));

export function createLeafTurn(book: HTMLElement, onChange: (first: number, visible: number) => void): LeafTurn {
  const pages = [...book.querySelectorAll<HTMLElement>(":scope > .sheet")];
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const single = matchMedia("(max-width: 55.99rem)");
  let current = 0;
  let turning = false;
  let queued: number | null = null;
  let frame = 0;

  const step = () => (single.matches ? 1 : 2);
  const spread = (i: number) => (single.matches ? [i] : [i - (i % 2), i - (i % 2) + 1]);
  const show = (indexes: number[]) => pages.forEach((p, i) => { p.hidden = !indexes.includes(i); });
  const settle = () => { show(spread(current)); onChange(current, step()); };

  function copyOf(page: HTMLElement, width: number, height: number, offset: number) {
    const copy = page.cloneNode(true) as HTMLElement;
    copy.hidden = false;
    copy.inert = true;
    copy.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
    Object.assign(copy.style, { width: `${width}px`, height: `${height}px`, left: `${-offset}px` });
    return copy;
  }

  function face(className: string, content: HTMLElement | null) {
    const el = document.createElement("div");
    const shade = document.createElement("i");
    el.className = className;
    if (content) el.append(content);
    el.append(shade);
    return { el, shade };
  }

  async function turnTo(target: number) {
    const forward = target > current;
    const one = single.matches;
    const from = spread(current);
    const to = spread(target);
    const height = book.offsetHeight;
    const width = one ? book.offsetWidth : book.offsetWidth / 2;
    if (still.matches || !height || document.hidden) { current = target; return; }

    const front = pages[one ? (forward ? current : target) : (forward ? from[1]! : to[1]!)];
    const back = one ? undefined : pages[forward ? to[0]! : from[0]!];
    if (!front) { current = target; return; }

    const leaf = document.createElement("div");
    leaf.className = "leaf";
    leaf.setAttribute("aria-hidden", "true");
    Object.assign(leaf.style, { left: one ? "0" : "50%", width: `${width}px`, height: `${height}px` });
    const stripWidth = width / STRIPS;
    let parent = leaf;
    const strips = Array.from({ length: STRIPS }, (_, i) => {
      const strip = document.createElement("div");
      strip.className = "leaf__strip";
      Object.assign(strip.style, { width: `${stripWidth}px`, left: `${i ? stripWidth : 0}px` });
      const recto = face("leaf__recto", copyOf(front, width, height, i * stripWidth));
      const verso = face("leaf__verso", back ? copyOf(back, width, height, width - (i + 1) * stripWidth) : null);
      strip.append(recto.el, verso.el);
      parent.append(strip);
      parent = strip;
      return { strip, light: recto.shade, dark: verso.shade };
    });

    // The leaf is painted lying flat before the pages under it change, so the first frame is never missing.
    strips.forEach(({ strip }) => { strip.style.transform = "rotateY(0deg)"; });
    if (!forward) strips[0]!.strip.style.transform = "rotateY(-180deg)";
    book.append(leaf);
    await nextFrame();
    await nextFrame();
    show(one ? [forward ? target : current] : forward ? [from[0]!, to[1]!] : [to[0]!, from[1]!]);
    const start = performance.now();
    await new Promise<void>((done) => {
      const draw = (now: number) => {
        const elapsed = Math.min(1, Math.max(0, (now - start) / DURATION_MS));
        const t = forward ? elapsed : 1 - elapsed;
        const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
        const bend = -Math.sin(t * Math.PI * 2) * 4;
        let before = 0;
        strips.forEach(({ strip, light, dark }, i) => {
          const angle = Math.max(-179.6, Math.min(-0.4, -180 * eased + bend * (i - STRIPS / 2)));
          strip.style.transform = `rotateY(${(angle - before).toFixed(2)}deg)`;
          before = angle;
          light.style.opacity = (Math.min(1, Math.abs(angle) / 90) * 0.2).toFixed(3);
          dark.style.opacity = (Math.min(1, Math.abs(180 + angle) / 90) * 0.16).toFixed(3);
        });
        if (one) leaf.style.opacity = t > 0.8 ? String(Math.max(0, 1 - (t - 0.8) / 0.2)) : "1";
        if (elapsed < 1) frame = requestAnimationFrame(draw);
        else done();
      };
      frame = requestAnimationFrame(draw);
    });
    current = target;
    leaf.remove();
  }

  async function goTo(index: number) {
    let target = Math.max(0, Math.min(pages.length - 1, index));
    if (!single.matches) target -= target % 2;
    if (turning) { queued = target; return; }
    if (target === current) return;
    turning = true;
    await turnTo(target);
    turning = false;
    settle();
    if (queued !== null) { const next = queued; queued = null; void goTo(next); }
  }

  const onResize = () => { if (!single.matches) current -= current % 2; settle(); };
  single.addEventListener("change", onResize);
  settle();

  return {
    goTo: (i) => void goTo(i),
    next: () => void goTo(current + step()),
    previous: () => void goTo(current - step()),
    destroy: () => {
      cancelAnimationFrame(frame);
      single.removeEventListener("change", onResize);
      book.querySelectorAll(":scope > .leaf").forEach((l) => l.remove());
      pages.forEach((p) => { p.hidden = false; });
    },
  };
}
