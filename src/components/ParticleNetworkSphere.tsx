"use client";

import { useEffect, useRef } from "react";

type P3 = { x: number; y: number; z: number };

/**
 * Abstract network sphere — thousands of glowing particles connected by
 * pulsing links, slowly rotating. Pure 2D canvas for performance; no globe
 * texture, no hacker aesthetic. Reacts subtly to the pointer.
 */
export function ParticleNetworkSphere({
  pointCount = 900,
  className,
}: {
  pointCount?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // ---- geometry: fibonacci sphere -------------------------------------
    const points: P3[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < pointCount; i++) {
      const y = 1 - (i / (pointCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      points.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
    }

    // ---- edges: connect near neighbours (capped) ------------------------
    const edges: [number, number][] = [];
    const threshold = 0.975; // cos(angle) — only very close points
    const maxPerNode = 3;
    const degree = new Array(pointCount).fill(0);
    for (let i = 0; i < pointCount; i++) {
      for (let j = i + 1; j < pointCount; j++) {
        if (degree[i] >= maxPerNode) break;
        const dot =
          points[i].x * points[j].x +
          points[i].y * points[j].y +
          points[i].z * points[j].z;
        if (dot > threshold) {
          edges.push([i, j]);
          degree[i]++;
          degree[j]++;
        }
      }
    }

    // ---- glow sprite (cheap soft particle) ------------------------------
    const sprite = document.createElement("canvas");
    const SP = 64;
    sprite.width = sprite.height = SP;
    const sctx = sprite.getContext("2d")!;
    const grad = sctx.createRadialGradient(
      SP / 2,
      SP / 2,
      0,
      SP / 2,
      SP / 2,
      SP / 2
    );
    grad.addColorStop(0, "rgba(140,240,255,1)");
    grad.addColorStop(0.25, "rgba(3,201,227,0.85)");
    grad.addColorStop(1, "rgba(3,201,227,0)");
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, SP, SP);

    // ---- sizing ---------------------------------------------------------
    let w = 0;
    let h = 0;
    let radius = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      radius = Math.min(w, h) * 0.36;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // ---- pointer parallax ----------------------------------------------
    let targetRX = 0;
    let targetRY = 0;
    let rotX = 0;
    let rotYOffset = 0;
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetRY = nx * 0.5;
      targetRX = ny * 0.35;
    };
    window.addEventListener("pointermove", onMove);

    // ---- render loop ----------------------------------------------------
    let raf = 0;
    let baseRot = 0;
    let t = 0;
    const projected = points.map(() => ({ x: 0, y: 0, z: 0, s: 0 }));

    const frame = () => {
      t += 0.016;
      baseRot += reduced ? 0 : 0.0016; // slow auto-rotation
      rotYOffset += (targetRY - rotYOffset) * 0.05;
      rotX += (targetRX - rotX) * 0.05;

      const ay = baseRot + rotYOffset;
      const ax = -0.32 + rotX; // slight top-down tilt
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);

      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const pulse = 0.5 + 0.5 * Math.sin(t * 0.6); // global slow pulse

      for (let i = 0; i < pointCount; i++) {
        const p = points[i];
        // rotate Y then X
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y1 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const depth = (z2 + 1) / 2; // 0 back .. 1 front
        projected[i].x = cx + x1 * radius;
        projected[i].y = cy + y1 * radius;
        projected[i].z = depth;
        projected[i].s = 0.6 + depth * 2.2;
      }

      // edges
      ctx.lineWidth = 1;
      for (let e = 0; e < edges.length; e++) {
        const a = projected[edges[e][0]];
        const b = projected[edges[e][1]];
        const depth = (a.z + b.z) / 2;
        const alpha = depth * depth * (0.1 + 0.22 * pulse);
        if (alpha < 0.012) continue;
        ctx.strokeStyle = `rgba(3,201,227,${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // particles (additive glow)
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < pointCount; i++) {
        const p = projected[i];
        const size = p.s * (3.2 + pulse * 1.1);
        const alpha = 0.15 + p.z * 0.85;
        ctx.globalAlpha = alpha;
        ctx.drawImage(
          sprite,
          p.x - size / 2,
          p.y - size / 2,
          size,
          size
        );
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      raf = requestAnimationFrame(frame);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [pointCount]);

  return <canvas ref={canvasRef} className={className} />;
}
