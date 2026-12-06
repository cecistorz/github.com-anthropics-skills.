import type { PlateMotif, PlateTone } from "@hlj/content";
import type { ReactNode } from "react";

/**
 * Art-directed illustration plates — the house's answer to generic stock photography.
 * Pure SVG line art, rendered on the server: zero image bytes, no layout shift, crisp at any DPI.
 */
const TONES: Record<PlateTone, { bg: string; line: string; accent: string }> = {
  ivory: { bg: "#ebe5d7", line: "#1b1a18", accent: "#8a6f3e" },
  obsidian: { bg: "#0f0f10", line: "#cdb588", accent: "#ece8de" },
  bordeaux: { bg: "#491c28", line: "#ead9bd", accent: "#bca478" },
  green: { bg: "#17372c", line: "#dccba4", accent: "#f3ecdc" },
  midnight: { bg: "#101b2d", line: "#d3d3d0", accent: "#bca478" },
  cognac: { bg: "#6e4a35", line: "#f4e7cf", accent: "#1b1411" },
};

const W = 1200;
const H = 800;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const f = (n: number) => Math.round(n * 10) / 10;

function arches(): ReactNode {
  const n = 5, w = 170, gap = 34, x0 = (W - (n * w + (n - 1) * gap)) / 2, base = 640, top = 300;
  return (
    <g>
      <line x1={80} y1={base} x2={W - 80} y2={base} />
      <line x1={80} y1={base + 18} x2={W - 80} y2={base + 18} opacity={0.5} />
      {range(n).map((i) => {
        const x = x0 + i * (w + gap), r = w / 2, cx = x + r;
        return (
          <g key={i}>
            <path d={`M${x} ${base} V${top + r} A${r} ${r} 0 0 1 ${x + w} ${top + r} V${base}`} />
            <path d={`M${x + 18} ${base} V${top + r + 8} A${r - 18} ${r - 18} 0 0 1 ${x + w - 18} ${top + r + 8} V${base}`} opacity={0.55} />
            <line x1={cx} y1={top - 6} x2={cx} y2={top + 14} className="pl-accent" />
          </g>
        );
      })}
      <line x1={80} y1={top - 40} x2={W - 80} y2={top - 40} opacity={0.5} />
      {range(28).map((i) => <line key={i} x1={f(100 + i * 37)} y1={top - 70} x2={f(100 + i * 37)} y2={top - 40} opacity={0.35} />)}
    </g>
  );
}

function horizon(): ReactNode {
  return (
    <g>
      <circle cx={820} cy={380} r={120} className="pl-accent" />
      <line x1={60} y1={420} x2={W - 60} y2={420} />
      {range(9).map((i) => {
        const y = 450 + i * i * 4.2 + i * 12;
        return <path key={i} opacity={1 - i * 0.08} d={`M60 ${y} Q ${300 + i * 20} ${y - 10} ${600} ${y} T ${W - 60} ${y}`} />;
      })}
      <path d="M330 410 L330 170 L450 405 Z" />
      <path d="M318 410 L318 200 L230 400 Z" opacity={0.7} />
      <path d="M260 418 Q 330 432 470 418" />
      <path d="M560 414 L560 290 L620 412 Z" opacity={0.5} />
    </g>
  );
}

function dial(): ReactNode {
  const cx = 600, cy = 400;
  return (
    <g>
      {[300, 286, 230].map((r, i) => <circle key={r} cx={cx} cy={cy} r={r} opacity={i === 1 ? 0.5 : 1} />)}
      {range(60).map((i) => {
        const a = (i / 60) * Math.PI * 2, major = i % 5 === 0;
        const r1 = major ? 252 : 270, r2 = 284;
        return <line key={i} x1={f(cx + Math.sin(a) * r1)} y1={f(cy - Math.cos(a) * r1)} x2={f(cx + Math.sin(a) * r2)} y2={f(cy - Math.cos(a) * r2)} strokeWidth={major ? 2.2 : 1} />;
      })}
      <circle cx={cx} cy={cy + 120} r={78} className="pl-accent" />
      {range(3).map((i) => {
        const a = (i / 3) * Math.PI * 2;
        return <line key={i} x1={cx} y1={cy + 120} x2={f(cx + Math.sin(a) * 78)} y2={f(cy + 120 - Math.cos(a) * 78)} className="pl-accent" />;
      })}
      <circle cx={cx} cy={cy + 120} r={30} />
      <path d={`M${cx} ${cy} L${cx + 10} ${cy - 150} L${cx} ${cy - 190} L${cx - 10} ${cy - 150} Z`} />
      <path d={`M${cx} ${cy} L${cx + 120} ${cy - 70}`} strokeWidth={2.4} />
      <circle cx={cx} cy={cy} r={7} />
    </g>
  );
}

function facet(): ReactNode {
  const cx = 600, cy = 400, R = 280, r = 150;
  const outer = range(16).map((i) => [cx + Math.cos((i / 16) * Math.PI * 2) * R, cy + Math.sin((i / 16) * Math.PI * 2) * R] as const);
  const table = range(8).map((i) => [cx + Math.cos((i / 8) * Math.PI * 2 + Math.PI / 8) * r, cy + Math.sin((i / 8) * Math.PI * 2 + Math.PI / 8) * r] as const);
  return (
    <g>
      <polygon points={outer.map((p) => p.map(f).join(",")).join(" ")} />
      <polygon points={table.map((p) => p.map(f).join(",")).join(" ")} className="pl-accent" />
      {table.map(([x, y], i) => {
        const o1 = outer[i * 2]!, o2 = outer[(i * 2 + 1) % 16]!, o3 = outer[(i * 2 + 2) % 16]!;
        return (
          <g key={i}>
            <line x1={f(x)} y1={f(y)} x2={f(o1[0])} y2={f(o1[1])} opacity={0.6} />
            <line x1={f(x)} y1={f(y)} x2={f(o2[0])} y2={f(o2[1])} />
            <line x1={f(x)} y1={f(y)} x2={f(o3[0])} y2={f(o3[1])} opacity={0.6} />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={R + 40} opacity={0.3} />
    </g>
  );
}

function colonnade(): ReactNode {
  const cx = 600, top = 120, base = 680;
  return (
    <g>
      <line x1={60} y1={base} x2={W - 60} y2={base} />
      {[-1, 1].map((side) => (
        <g key={side}>
          {range(3).map((row) =>
            range(4).map((col) => {
              const x = side < 0 ? 110 + col * 82 : W - 110 - 54 - col * 82, y = 330 + row * 108;
              return <path key={`${row}-${col}`} d={`M${x} ${y + 76} V${y + 20} A27 27 0 0 1 ${x + 54} ${y + 20} V${y + 76}`} opacity={0.75} />;
            }),
          )}
          <line x1={side < 0 ? 90 : W - 90} y1={300} x2={side < 0 ? 450 : W - 450} y2={300} />
          <line x1={side < 0 ? 90 : W - 90} y1={290} x2={side < 0 ? 450 : W - 450} y2={290} opacity={0.5} />
        </g>
      ))}
      <rect x={cx - 38} y={top + 60} width={76} height={base - top - 100} />
      {range(14).map((i) => <path key={i} d={`M${cx - 38} ${top + 80 + i * 32} L${cx + 38} ${top + 64 + i * 32}`} opacity={0.6} />)}
      <rect x={cx - 56} y={base - 40} width={112} height={40} />
      <rect x={cx - 48} y={top + 40} width={96} height={20} />
      <path d={`M${cx - 10} ${top + 40} V${top} M${cx} ${top - 30} V${top} M${cx + 10} ${top + 40} V${top}`} className="pl-accent" />
      <circle cx={cx} cy={top - 40} r={10} className="pl-accent" />
    </g>
  );
}

function drape(): ReactNode {
  return (
    <g>
      {range(22).map((i) => {
        const x = 220 + i * 34, sway = Math.sin(i / 2.4) * 70;
        return <path key={i} opacity={0.35 + (i % 4) * 0.18} d={`M${x} 90 C ${f(x + sway)} 300, ${f(x - sway * 1.4)} 520, ${f(x + sway * 0.6 + (i - 11) * 12)} 720`} />;
      })}
      <path d="M200 90 H1000" className="pl-accent" />
      <circle cx={600} cy={90} r={6} className="pl-accent" />
    </g>
  );
}

function laurel(): ReactNode {
  const leaves = (side: 1 | -1) =>
    range(11).map((i) => {
      const t = 0.28 + i * 0.105, a = Math.PI / 2 + side * (t * Math.PI * 0.82);
      const x = 600 + Math.cos(a) * 250, y = 440 + Math.sin(a) * 250;
      const rot = (a * 180) / Math.PI + (side > 0 ? 60 : -60);
      return <ellipse key={i} cx={f(x)} cy={f(y)} rx={44} ry={15} transform={`rotate(${f(rot)} ${f(x)} ${f(y)})`} />;
    });
  return (
    <g>
      <path d="M600 690 A250 250 0 0 1 382 316" />
      <path d="M600 690 A250 250 0 0 0 818 316" />
      {leaves(1)}
      {leaves(-1)}
      <circle cx={600} cy={440} r={110} className="pl-accent" />
      <circle cx={600} cy={440} r={98} opacity={0.5} />
    </g>
  );
}

function wing(): ReactNode {
  return (
    <g>
      <circle cx={900} cy={210} r={64} className="pl-accent" />
      <circle cx={928} cy={196} r={58} className="pl-mask" />
      {range(12).map((i) => {
        const y = 420 + i * 22;
        return <line key={i} x1={80 + i * 30} y1={y} x2={W - 80} y2={f(y - 40 + i * 4)} opacity={1 - i * 0.065} />;
      })}
      {range(7).map((i) => {
        const x = 170 + i * 128;
        return <path key={i} d={`M${x} 380 V330 A44 44 0 0 1 ${x + 88} 330 V380 Z`} opacity={0.8} />;
      })}
      <line x1={120} y1={392} x2={1080} y2={392} />
      <line x1={120} y1={300} x2={1080} y2={300} opacity={0.4} />
    </g>
  );
}

function star(): ReactNode {
  const cx = 600, cy = 400;
  const pts = range(16).map((i) => {
    const r = i % 2 ? 70 : 170, a = (i / 16) * Math.PI * 2 - Math.PI / 2;
    return `${f(cx + Math.cos(a) * r)},${f(cy + Math.sin(a) * r)}`;
  });
  return (
    <g>
      <circle cx={cx} cy={cy} r={300} />
      <circle cx={cx} cy={cy} r={250} opacity={0.5} />
      <polygon points={pts.join(" ")} className="pl-accent" />
      <path d="M210 160 V640 M190 160 V260 Q190 300 210 300 Q230 300 230 260 V160" />
      <path d="M990 160 Q1040 260 990 380 V640" />
    </g>
  );
}

function vine(): ReactNode {
  return (
    <g>
      <path d="M180 700 C 360 600, 380 380, 600 330 S 900 150, 1040 110" />
      {range(9).map((i) => {
        const t = i / 8, x = 220 + t * 800, y = 660 - t * 520 + Math.sin(t * 6) * 40;
        const s = i % 2 ? 1 : -1;
        return <path key={i} d={`M${f(x)} ${f(y)} q ${s * 50} -70 ${s * 110} -40 q ${-s * 40} 60 ${-s * 110} 40 Z`} opacity={0.85} />;
      })}
      {range(5).map((i) => <circle key={i} cx={f(560 + (i % 3) * 22)} cy={f(400 + Math.floor(i / 2) * 22)} r={12} className="pl-accent" />)}
    </g>
  );
}

const MOTIFS: Record<PlateMotif, () => ReactNode> = { arches, horizon, dial, facet, colonnade, drape, laurel, wing, star, vine };

export function Plate({ motif, tone, label }: { motif: PlateMotif; tone: PlateTone; label: string }) {
  const t = TONES[tone];
  return (
    <svg
      className="plate"
      data-tone={tone}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}
      style={{ ["--pl-bg" as string]: t.bg, ["--pl-line" as string]: t.line, ["--pl-accent" as string]: t.accent }}
    >
      <rect width={W} height={H} fill="var(--pl-bg)" />
      <g className="pl-art" fill="none" stroke="var(--pl-line)" strokeWidth={1.4} vectorEffect="non-scaling-stroke">
        {MOTIFS[motif]()}
      </g>
    </svg>
  );
}
