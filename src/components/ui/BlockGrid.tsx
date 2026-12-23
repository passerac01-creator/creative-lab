"use client";

import { useEffect, useRef } from "react";

const CELL_REM = 4.75; // même pas que .hero-bg-grid

/**
 * Les cases du quadrillage du héros s'allument sous le pointeur puis
 * s'éteignent, avec quelques cases spontanées. La boucle s'arrête dès que plus
 * rien n'est allumé, hors champ, et en mouvement réduit.
 */
export function BlockGrid({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lit = new Map<string, { x: number; y: number; alpha: number }>();
    let cell = 76;
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      cell = CELL_REM * parseFloat(getComputedStyle(document.documentElement).fontSize);
    };

    const draw = () => {
      frame = 0;
      context.clearRect(0, 0, width, height);
      for (const [key, block] of lit) {
        block.alpha *= 0.965;
        if (block.alpha < 0.004) {
          lit.delete(key);
          continue;
        }
        context.fillStyle = `rgba(21, 94, 239, ${block.alpha})`;
        context.fillRect(block.x * cell + 1, block.y * cell + 1, cell - 1, cell - 1);
      }
      if (lit.size > 0 && visible) frame = requestAnimationFrame(draw);
    };

    const light = (x: number, y: number, alpha: number) => {
      const key = `${x}:${y}`;
      lit.set(key, { x, y, alpha: Math.max(alpha, lit.get(key)?.alpha ?? 0) });
      if (!frame && visible) frame = requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !visible) return;
      const box = canvas.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      if (x < 0 || y < 0 || x > width || y > height) return;
      light(Math.floor(x / cell), Math.floor(y / cell), 0.2);
    };

    const ambient = window.setInterval(() => {
      if (!visible || document.hidden) return;
      light(
        Math.floor(Math.random() * Math.ceil(width / cell)),
        Math.floor(Math.random() * Math.ceil((height * 0.7) / cell)),
        0.12,
      );
    }, 700);

    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    viewObserver.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    resize();

    return () => {
      window.clearInterval(ambient);
      window.removeEventListener("pointermove", onMove);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
