import {useEffect, useRef} from 'react';
import {useTheme} from '../context/ThemeContext';
import {useReducedMotion} from '../hooks/useReducedMotion';

/**
 * High-efficiency, dependency-free HTML5 2D Canvas sculptural protagonist.
 * Reads scrollY natively without React re-renders, caches ribbon gradients across
 * frames to prevent GC churn, caps DPR on large desktops for silky scroll speed,
 * and pauses immediately off-screen or in background tabs.
 */
export function LightFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({x: 0.72, y: 0.48, tx: 0.72, ty: 0.48});
  const reducedMotion = useReducedMotion();
  const {themeMeta} = useTheme();
  const paletteRef = useRef(themeMeta.canvas);

  useEffect(() => {
    paletteRef.current = themeMeta.canvas;
  }, [themeMeta]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', {alpha: true});
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationId = 0;
    let isDisposed = false;

    // Pre-allocated theme gradient cache (rebuilt ONLY on resize or theme switch)
    let gradPrimary: CanvasGradient | null = null;
    let gradSecondary: CanvasGradient | null = null;
    let gradAccent: CanvasGradient | null = null;
    let cachedScrim: CanvasGradient | null = null;

    const motes = Array.from({length: 20}, (_, i) => {
      const seed = i * 1.6180339;
      return {
        angle: seed * Math.PI * 2,
        radiusFactor: 0.42 + ((i * 37) % 100) / 145,
        speed: 0.048 + ((i * 19) % 10) * 0.007,
        size: 0.8 + ((i * 13) % 10) * 0.13,
        phase: seed * 4.3,
        tone: i % 3 === 0 ? 'primary' : i % 3 === 1 ? 'secondary' : 'ink',
      };
    });

    const rebuildCaches = () => {
      const p = paletteRef.current;
      const isLight = p.mode === 'light';
      const isCompact = width < 768;
      const isTablet = width >= 768 && width < 1024;
      const baseX = width * (isCompact ? 0.56 : isTablet ? 0.72 : 0.74);
      const baseY = height * (isCompact ? 0.64 : 0.48);
      const span = Math.min(width * 0.44, height * 0.52, 460);

      gradPrimary = ctx.createLinearGradient(
        baseX - span,
        baseY - span * 0.7,
        baseX + span,
        baseY + span * 0.7,
      );
      gradPrimary.addColorStop(0, `rgba(${p.primaryRgb}, 0)`);
      gradPrimary.addColorStop(0.28, `rgba(${p.primaryRgb}, ${isLight ? 0.18 : 0.28})`);
      gradPrimary.addColorStop(0.55, `rgba(${p.inkRgb}, ${isLight ? 0.14 : 0.34})`);
      gradPrimary.addColorStop(0.8, `rgba(${p.secondaryRgb}, ${isLight ? 0.15 : 0.22})`);
      gradPrimary.addColorStop(1, `rgba(${p.secondaryRgb}, 0)`);

      gradSecondary = ctx.createLinearGradient(
        baseX - span,
        baseY + span * 0.6,
        baseX + span,
        baseY - span * 0.6,
      );
      gradSecondary.addColorStop(0, `rgba(${p.secondaryRgb}, 0)`);
      gradSecondary.addColorStop(0.32, `rgba(${p.secondaryRgb}, ${isLight ? 0.16 : 0.24})`);
      gradSecondary.addColorStop(0.6, `rgba(${p.primaryRgb}, ${isLight ? 0.19 : 0.31})`);
      gradSecondary.addColorStop(0.86, `rgba(${p.inkRgb}, ${isLight ? 0.11 : 0.18})`);
      gradSecondary.addColorStop(1, `rgba(${p.inkRgb}, 0)`);

      gradAccent = ctx.createLinearGradient(
        baseX - span * 0.9,
        baseY - span * 0.8,
        baseX + span * 0.9,
        baseY + span * 0.8,
      );
      gradAccent.addColorStop(0, `rgba(${p.primaryRgb}, 0)`);
      gradAccent.addColorStop(0.38, `rgba(${p.primaryRgb}, ${isLight ? 0.12 : 0.19})`);
      gradAccent.addColorStop(0.68, `rgba(${p.secondaryRgb}, ${isLight ? 0.14 : 0.23})`);
      gradAccent.addColorStop(1, `rgba(${p.secondaryRgb}, 0)`);

      if (isCompact) {
        const s = ctx.createLinearGradient(0, 0, 0, height * 0.66);
        s.addColorStop(0, `rgba(${p.scrimRgb}, 0.86)`);
        s.addColorStop(0.54, `rgba(${p.scrimRgb}, 0.54)`);
        s.addColorStop(1, `rgba(${p.scrimRgb}, 0.06)`);
        cachedScrim = s;
      } else {
        const s = ctx.createLinearGradient(0, 0, width * 0.64, 0);
        s.addColorStop(0, `rgba(${p.scrimRgb}, 0.9)`);
        s.addColorStop(0.52, `rgba(${p.scrimRgb}, 0.48)`);
        s.addColorStop(1, `rgba(${p.scrimRgb}, 0.04)`);
        cachedScrim = s;
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      // Cap DPR smoothly on large desktops (1.5x stays razor-sharp with 44% less fill cost than 2.0x)
      const rawDpr = window.devicePixelRatio || 1;
      dpr = width >= 1024 ? Math.min(rawDpr, 1.5) : Math.min(rawDpr, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuildCaches();
    };

    const drawRibbonPass = (
      timeSec: number,
      cx: number,
      cy: number,
      rx: number,
      ry: number,
      ribbonCount: number,
      steps: number,
      layer: 'back' | 'front',
      pointerDx: number,
      pointerDy: number,
      scrollProgress: number,
    ) => {
      const twistBase = timeSec * 0.14 + scrollProgress * 0.62 + pointerDx * 0.78;
      const tilt = -0.32 + pointerDy * 0.32 + scrollProgress * 0.2;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      const layerShift = layer === 'back' ? -0.45 : 0.45;
      const baseAlphaScale = layer === 'front' ? 0.95 : 0.56;

      for (let i = 0; i < ribbonCount; i++) {
        const norm = i / Math.max(1, ribbonCount - 1);
        const centered = norm - 0.5;
        const shellScale = 0.68 + norm * 0.52;
        const lobePhase = norm * Math.PI * 1.45 + twistBase;
        const depthFade = 1 - Math.abs(centered) * 1.35;

        ctx.globalAlpha = Math.max(0.14, depthFade * baseAlphaScale);
        ctx.strokeStyle =
          (norm < 0.42 ? gradPrimary : norm < 0.72 ? gradSecondary : gradAccent) ?? '#fff';
        ctx.lineWidth = i % 5 === 0 ? 1.25 : layer === 'front' ? 0.85 : 0.6;

        ctx.beginPath();
        const radiusBase = shellScale * (1 + scrollProgress * 0.07);
        const yAspect = 0.52 + 0.28 * Math.cos(lobePhase * 0.65);
        const offX = centered * rx * 0.24 * layerShift + pointerDx * 14 * (layer === 'front' ? 1 : 0.4);
        const offY = centered * ry * 0.34 * (layer === 'front' ? 1 : -1) + pointerDy * 14 * (layer === 'front' ? 1 : 0.4);

        for (let s = 0; s <= steps; s++) {
          const theta = (s / steps) * Math.PI * 2;
          const harmonic =
            Math.sin(theta * 3 + lobePhase) * 0.14 +
            Math.cos(theta * 2 - timeSec * 0.21 + norm * 3.1) * 0.11 +
            Math.sin(theta * 5 + timeSec * 0.11 - norm * 2.4) * 0.04;
          const depthTerm = Math.sin(theta + layerShift + norm * 1.15);
          const rm = radiusBase * (1 + harmonic + depthTerm * 0.07);

          const lx = Math.cos(theta) * rx * rm;
          const ly =
            Math.sin(theta) * ry * rm * yAspect +
            Math.sin(theta * 2 + lobePhase * 0.5) * ry * 0.22;

          const px = cx + lx * cosT - ly * sinT + offX;
          const py = cy + lx * sinT + ly * cosT + offY;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const drawSculpturalCore = (
      timeSec: number,
      cx: number,
      cy: number,
      radius: number,
      pointerDx: number,
      pointerDy: number,
      palette: typeof paletteRef.current,
    ) => {
      const isLight = palette.mode === 'light';
      const specX = cx - radius * 0.28 + pointerDx * radius * 0.24;
      const specY = cy - radius * 0.26 + pointerDy * radius * 0.24;

      ctx.save();
      ctx.beginPath();
      const lobes = 56;
      for (let i = 0; i <= lobes; i++) {
        const theta = (i / lobes) * Math.PI * 2;
        const breathe =
          1 +
          Math.sin(theta * 3 + timeSec * 0.28) * 0.055 +
          Math.cos(theta * 2 - timeSec * 0.19) * 0.045;
        const r = radius * 0.48 * breathe;
        const x = cx + Math.cos(theta) * r * 1.06;
        const y = cy + Math.sin(theta) * r * 0.94;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();

      const bodyGrad = ctx.createRadialGradient(
        specX,
        specY,
        radius * 0.04,
        cx,
        cy,
        radius * 0.62,
      );
      if (isLight) {
        bodyGrad.addColorStop(0, `rgba(${palette.primaryRgb}, 0.2)`);
        bodyGrad.addColorStop(0.55, `rgba(${palette.secondaryRgb}, 0.11)`);
        bodyGrad.addColorStop(1, `rgba(${palette.scrimRgb}, 0)`);
      } else {
        bodyGrad.addColorStop(0, `rgba(${palette.inkRgb}, 0.14)`);
        bodyGrad.addColorStop(0.24, `rgba(${palette.primaryRgb}, 0.23)`);
        bodyGrad.addColorStop(0.58, `rgba(${palette.secondaryRgb}, 0.12)`);
        bodyGrad.addColorStop(0.88, `rgba(${palette.scrimRgb}, 0.62)`);
        bodyGrad.addColorStop(1, `rgba(${palette.scrimRgb}, 0)`);
      }
      ctx.fillStyle = bodyGrad;
      ctx.fill();

      ctx.strokeStyle = `rgba(${palette.inkRgb}, ${isLight ? 0.18 : 0.15})`;
      ctx.lineWidth = 0.85;
      ctx.stroke();

      const filamentGrad = ctx.createRadialGradient(
        specX + radius * 0.1,
        specY + radius * 0.12,
        0,
        specX + radius * 0.1,
        specY + radius * 0.12,
        radius * 0.34,
      );
      filamentGrad.addColorStop(0, `rgba(${palette.inkRgb}, ${isLight ? 0.16 : 0.32})`);
      filamentGrad.addColorStop(0.45, `rgba(${palette.primaryRgb}, ${isLight ? 0.08 : 0.18})`);
      filamentGrad.addColorStop(1, `rgba(${palette.primaryRgb}, 0)`);
      ctx.fillStyle = filamentGrad;
      ctx.beginPath();
      ctx.arc(specX + radius * 0.1, specY + radius * 0.12, radius * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      const isCompact = width < 768;
      const isTablet = width >= 768 && width < 1024;
      const pointer = pointerRef.current;

      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      const currentScroll = window.scrollY || 0;
      const scrollProgress = Math.min(1, Math.max(0, currentScroll / 760));
      const baseFocalX = isCompact ? 0.56 : isTablet ? 0.72 : 0.74;
      const baseFocalY = isCompact ? 0.64 : 0.48;
      const pointerDx = (pointer.x - 0.5) * (isCompact ? 0.5 : 1);
      const pointerDy = (pointer.y - 0.5) * (isCompact ? 0.45 : 1);

      const cx = width * (baseFocalX + pointerDx * 0.055);
      const cy = height * (baseFocalY + pointerDy * 0.05) - currentScroll * 0.075;
      const sculptureRadius = Math.min(
        width * (isCompact ? 0.54 : isTablet ? 0.36 : 0.29),
        height * (isCompact ? 0.34 : 0.42),
        390,
      );

      const palette = paletteRef.current;
      const isLight = palette.mode === 'light';
      const bloomScale = isLight ? 0.48 : 1;

      ctx.save();
      ctx.globalCompositeOperation = isLight ? 'source-over' : 'screen';

      // Atmospheric halo enveloping the sculptural protagonist
      const outerHalo = ctx.createRadialGradient(
        cx - sculptureRadius * 0.14,
        cy - sculptureRadius * 0.1,
        sculptureRadius * 0.1,
        cx,
        cy,
        sculptureRadius * 2.1,
      );
      outerHalo.addColorStop(0, `rgba(${palette.primaryRgb}, ${0.22 * bloomScale})`);
      outerHalo.addColorStop(0.4, `rgba(${palette.secondaryRgb}, ${0.1 * bloomScale})`);
      outerHalo.addColorStop(1, `rgba(${palette.scrimRgb}, 0)`);
      ctx.fillStyle = outerHalo;
      ctx.fillRect(0, 0, width, height);

      const ribbonSteps = isCompact ? 46 : 68;
      drawRibbonPass(
        timeSec,
        cx,
        cy,
        sculptureRadius * 1.18,
        sculptureRadius * 0.94,
        isCompact ? 8 : 12,
        ribbonSteps,
        'back',
        pointerDx,
        pointerDy,
        scrollProgress,
      );

      ctx.globalCompositeOperation = 'source-over';
      drawSculpturalCore(timeSec, cx, cy, sculptureRadius, pointerDx, pointerDy, palette);

      const meridianConfigs = [
        {rx: 1.05, ry: 0.38, rot: -0.42 + timeSec * 0.024, alpha: isLight ? 0.16 : 0.11},
        {rx: 1.24, ry: 0.56, rot: 0.58 - timeSec * 0.018, alpha: isLight ? 0.12 : 0.075},
        {rx: 1.48, ry: 0.92, rot: -0.18 + timeSec * 0.012, alpha: isLight ? 0.09 : 0.055},
      ];
      meridianConfigs.forEach((m, idx) => {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${palette.inkRgb}, ${m.alpha})`;
        ctx.lineWidth = idx === 0 ? 0.9 : 0.65;
        ctx.ellipse(
          cx + Math.sin(timeSec * 0.15 + idx * 1.8) * 6,
          cy + Math.cos(timeSec * 0.13 + idx * 1.5) * 5,
          sculptureRadius * m.rx * (1 + scrollProgress * 0.05),
          sculptureRadius * m.ry * (1 + scrollProgress * 0.05),
          m.rot + pointerDx * 0.14,
          0,
          Math.PI * 2,
        );
        ctx.stroke();
      });

      ctx.globalCompositeOperation = isLight ? 'source-over' : 'screen';
      drawRibbonPass(
        timeSec + 0.6,
        cx,
        cy,
        sculptureRadius * 1.06,
        sculptureRadius * 0.88,
        isCompact ? 9 : 14,
        ribbonSteps,
        'front',
        pointerDx,
        pointerDy,
        scrollProgress,
      );

      const moteCount = isCompact ? 11 : motes.length;
      for (let i = 0; i < moteCount; i++) {
        const m = motes[i];
        const a = m.angle + timeSec * m.speed + scrollProgress * 0.36;
        const r = sculptureRadius * (0.9 + m.radiusFactor * 0.95);
        const mx = cx + Math.cos(a) * r * 1.15 + pointerDx * 16;
        const my = cy + Math.sin(a * 0.92 + m.phase * 0.1) * r * 0.72 + pointerDy * 12;
        const pulse = 0.45 + 0.55 * Math.sin(timeSec * 0.8 + m.phase);
        const rgb =
          m.tone === 'primary'
            ? palette.primaryRgb
            : m.tone === 'secondary'
              ? palette.secondaryRgb
              : palette.inkRgb;
        ctx.fillStyle = `rgba(${rgb}, ${pulse * (isLight ? 0.24 : 0.32)})`;
        ctx.beginPath();
        ctx.arc(mx, my, m.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      if (cachedScrim) {
        ctx.fillStyle = cachedScrim;
        ctx.fillRect(0, 0, width, height);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotion || event.pointerType !== 'mouse') return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerRef.current.tx = Math.max(0.08, Math.min(0.95, (event.clientX - rect.left) / rect.width));
      pointerRef.current.ty = Math.max(0.08, Math.min(0.92, (event.clientY - rect.top) / rect.height));
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (reducedMotion || event.touches.length === 0) return;
      const touch = event.touches[0];
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerRef.current.tx = Math.max(0.1, Math.min(0.94, (touch.clientX - rect.left) / rect.width));
      pointerRef.current.ty = Math.max(0.1, Math.min(0.9, (touch.clientY - rect.top) / rect.height));
    };

    const handlePointerLeave = () => {
      pointerRef.current.tx = width < 768 ? 0.56 : 0.72;
      pointerRef.current.ty = width < 768 ? 0.6 : 0.48;
    };

    const start = performance.now();
    let isInViewport = true;
    let isPageVisible = !document.hidden;

    const loop = (now: number) => {
      if (isDisposed || !isInViewport || !isPageVisible) {
        animationId = 0;
        return;
      }
      drawFrame((now - start) / 1000);
      animationId = window.requestAnimationFrame(loop);
    };

    const syncLoop = () => {
      if (isDisposed) return;
      if (reducedMotion) {
        drawFrame(2.2);
        return;
      }
      if (isInViewport && isPageVisible) {
        if (!animationId) {
          animationId = window.requestAnimationFrame(loop);
        }
      } else if (animationId) {
        window.cancelAnimationFrame(animationId);
        animationId = 0;
      }
    };

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      syncLoop();
    };

    const visibilityObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              isInViewport = entry.isIntersecting;
              syncLoop();
            },
            {threshold: 0},
          )
        : null;
    visibilityObserver?.observe(canvas);

    resize();
    syncLoop();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotion || !isInViewport || !isPageVisible) {
        drawFrame(2.2);
      }
    });
    resizeObserver.observe(canvas);

    window.addEventListener('pointermove', handlePointerMove, {passive: true});
    window.addEventListener('touchmove', handleTouchMove, {passive: true});
    document.addEventListener('mouseleave', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      isDisposed = true;
      if (animationId) window.cancelAnimationFrame(animationId);
      visibilityObserver?.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [reducedMotion, themeMeta]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-full w-full block"
    />
  );
}
