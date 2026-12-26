"use client";

import { useEffect, useRef } from "react";

/**
 * The house watch, beside the morning-edition sign-up: a salmon dress dial in a polished steel case, drawn on canvas
 * and showing the hour in Brasília. The case tilts toward the pointer and the light on the steel, the applied indices
 * and the crystal moves with it, so it reads as an object, not a picture. Decorative (aria-hidden).
 * Reduced motion: hands still tell the time, once a minute, with no tilt and no sweep.
 */
export function DressWatch() {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = cv.current, box = wrap.current;
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" });
    let S = 0, raf = 0, timer = 0, visible = true;
    let tx = 0, ty = 0, lx = 0, ly = 0; // target and current tilt (-0.5..0.5)

    const size = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      S = r.width; canvas.width = Math.round(S * d); canvas.height = Math.round(S * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };

    const now = () => {
      const p = Object.fromEntries(fmt.formatToParts(new Date()).map((x) => [x.type, x.value]));
      const ms = still ? 0 : new Date().getMilliseconds();
      return { h: Number(p.hour) % 12, m: Number(p.minute), s: Number(p.second) + ms / 1000 };
    };

    // A hand: a tapered leaf, lit on one flank and shaded on the other, so it stands off the dial.
    const hand = (ang: number, len: number, w: number, tail: number, light: number) => {
      ctx.save(); ctx.rotate(ang);
      ctx.shadowColor = "rgba(40,18,8,.35)"; ctx.shadowBlur = S * 0.012; ctx.shadowOffsetX = S * 0.006 - lx * S * 0.01; ctx.shadowOffsetY = S * 0.01 - ly * S * 0.01;
      ctx.beginPath(); ctx.moveTo(0, tail); ctx.lineTo(-w, 0); ctx.lineTo(0, -len); ctx.lineTo(w, 0); ctx.closePath();
      ctx.fillStyle = "#1a1d22"; ctx.fill(); ctx.shadowColor = "transparent";
      ctx.beginPath(); ctx.moveTo(0, tail); ctx.lineTo(light > 0 ? w : -w, 0); ctx.lineTo(0, -len); ctx.closePath();
      ctx.fillStyle = "rgba(200,215,235,.32)"; ctx.fill();
      ctx.restore();
    };

    const draw = () => {
      const c = S / 2, R = S * 0.46;
      const L = { x: -0.55 + lx * 1.4, y: -0.7 + ly * 1.4 }; // light direction follows the tilt
      ctx.clearRect(0, 0, S, S);
      ctx.save(); ctx.translate(c, c);

      // case: polished steel with a moving highlight
      let g = ctx.createLinearGradient(L.x * R, L.y * R, -L.x * R, -L.y * R);
      g.addColorStop(0, "#fbfcfd"); g.addColorStop(0.22, "#b9c0c7"); g.addColorStop(0.5, "#6f7780"); g.addColorStop(0.78, "#d7dce1"); g.addColorStop(1, "#59606a");
      ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
      // fine bezel step
      g = ctx.createLinearGradient(-L.x * R, -L.y * R, L.x * R, L.y * R);
      g.addColorStop(0, "#f2f4f6"); g.addColorStop(0.5, "#8d949c"); g.addColorStop(1, "#e9ecef");
      ctx.beginPath(); ctx.arc(0, 0, R * 0.9, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();

      // dial: salmon with a sunburst
      const D = R * 0.86;
      g = ctx.createRadialGradient(L.x * D * 0.4, L.y * D * 0.4, D * 0.05, 0, 0, D);
      g.addColorStop(0, "#f3cdb9"); g.addColorStop(0.6, "#e4b29b"); g.addColorStop(1, "#c98f76");
      ctx.beginPath(); ctx.arc(0, 0, D, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
      ctx.save(); ctx.clip();
      for (let i = 0; i < 180; i++) {
        const a = (i / 180) * Math.PI * 2, k = Math.cos(a - Math.atan2(L.y, L.x)) * 0.5 + 0.5;
        ctx.strokeStyle = `rgba(255,240,230,${0.02 + k * 0.07})`; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * D, Math.sin(a) * D); ctx.stroke();
      }
      ctx.restore();

      // railway minute track
      ctx.strokeStyle = "rgba(42,22,16,.75)"; ctx.lineWidth = Math.max(0.6, S * 0.0025);
      ctx.beginPath(); ctx.arc(0, 0, D * 0.93, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, D * 0.87, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 60; i++) {
        const a = (i / 60) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(Math.sin(a) * D * 0.87, -Math.cos(a) * D * 0.87); ctx.lineTo(Math.sin(a) * D * 0.93, -Math.cos(a) * D * 0.93); ctx.stroke();
      }

      // applied baton indices, lit on the side that faces the light
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.save(); ctx.rotate(a);
        const w = i % 3 === 0 ? D * 0.055 : D * 0.035, h = i % 3 === 0 ? D * 0.2 : D * 0.15;
        ctx.shadowColor = "rgba(60,25,10,.35)"; ctx.shadowBlur = S * 0.008; ctx.shadowOffsetY = S * 0.006;
        const ig = ctx.createLinearGradient(-w / 2, 0, w / 2, 0);
        const lit = Math.cos(a + Math.atan2(L.x, -L.y)) > 0;
        ig.addColorStop(0, lit ? "#ffffff" : "#8e959d"); ig.addColorStop(0.5, "#c9cfd6"); ig.addColorStop(1, lit ? "#7b828b" : "#f4f6f8");
        ctx.fillStyle = ig; ctx.fillRect(-w / 2, -D * 0.82, w, h);
        ctx.restore();
      }

      // name, in the house Didone
      ctx.fillStyle = "rgba(42,22,16,.88)"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.font = `500 ${Math.round(D * 0.12)}px "Bodoni Moda", "Didot", serif`;
      ctx.fillText("HL", 0, -D * 0.36);
      ctx.font = `italic 400 ${Math.round(D * 0.065)}px "Source Serif 4", Georgia, serif`;
      ctx.fillText("Brasília", 0, D * 0.42);

      // hands
      const t = now();
      hand(((t.h + t.m / 60) / 12) * Math.PI * 2, D * 0.52, D * 0.055, D * 0.1, L.x);
      hand(((t.m + t.s / 60) / 60) * Math.PI * 2, D * 0.78, D * 0.042, D * 0.12, L.x);
      if (!still) {
        ctx.save(); ctx.rotate((t.s / 60) * Math.PI * 2);
        ctx.strokeStyle = "#1d3c96"; ctx.lineWidth = Math.max(1, S * 0.004);
        ctx.beginPath(); ctx.moveTo(0, D * 0.18); ctx.lineTo(0, -D * 0.86); ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath(); ctx.arc(0, 0, D * 0.035, 0, Math.PI * 2); ctx.fillStyle = "#1a1d22"; ctx.fill();

      // crystal: a soft reflection that slides as the case turns
      ctx.save(); ctx.beginPath(); ctx.arc(0, 0, D, 0, Math.PI * 2); ctx.clip();
      g = ctx.createLinearGradient(-D + lx * D, -D + ly * D, D * 0.2 + lx * D, D * 0.2 + ly * D);
      g.addColorStop(0, "rgba(255,255,255,.28)"); g.addColorStop(0.45, "rgba(255,255,255,.06)"); g.addColorStop(0.46, "rgba(255,255,255,0)");
      ctx.fillStyle = g; ctx.fillRect(-D, -D, D * 2, D * 2);
      ctx.restore();
      ctx.restore();
    };

    const loop = () => {
      raf = 0;
      lx += (tx - lx) * 0.08; ly += (ty - ly) * 0.08;
      box.style.setProperty("--rx", `${(-ly * 18).toFixed(2)}deg`);
      box.style.setProperty("--ry", `${(lx * 22).toFixed(2)}deg`);
      draw();
      if (visible) raf = requestAnimationFrame(loop);
    };

    size();
    const ro = new ResizeObserver(() => { size(); draw(); });
    ro.observe(canvas);
    if (still) {
      draw();
      timer = window.setInterval(draw, 30_000);
    } else {
      const io = new IntersectionObserver(([e]) => { visible = e?.isIntersecting ?? true; if (visible && !raf) raf = requestAnimationFrame(loop); });
      io.observe(canvas);
      const zone = box.closest("section") ?? box;
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const r = box.getBoundingClientRect();
        tx = Math.max(-0.5, Math.min(0.5, (e.clientX - (r.left + r.width / 2)) / (r.width * 2)));
        ty = Math.max(-0.5, Math.min(0.5, (e.clientY - (r.top + r.height / 2)) / (r.height * 2)));
      };
      const leave = () => { tx = 0; ty = 0; };
      zone.addEventListener("pointermove", move as EventListener);
      zone.addEventListener("pointerleave", leave);
      raf = requestAnimationFrame(loop);
      return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf); zone.removeEventListener("pointermove", move as EventListener); zone.removeEventListener("pointerleave", leave); };
    }
    return () => { ro.disconnect(); clearInterval(timer); };
  }, []);

  return (
    <div className="dress-watch" ref={wrap} aria-hidden="true">
      <canvas ref={cv} className="dress-watch__face" />
      <span className="dress-watch__crown" />
    </div>
  );
}
