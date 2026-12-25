// Full-viewport ambient backdrop canvas: gentle snow, warm gold sparkles, or floating motes.

export function createBackdrop(canvas) {
  const ctx = canvas.getContext('2d');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let effect = 'motes';
  let rafId = null;
  let width = 0;
  let height = 0;
  let tick = 0;

  const particles = Array.from({ length: 58 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.0 + Math.random() * 2.4,
    speed: 0.00035 + Math.random() * 0.00105,
    drift: (Math.random() - 0.5) * 0.00045,
    phase: Math.random() * Math.PI * 2,
    depth: 0.45 + Math.random() * 0.65
  }));

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reducedMotion) drawFrame(false);
  }

  function isDark() {
    return document.documentElement.getAttribute('data-mode') === 'dark';
  }

  function drawFrame(advance = true) {
    ctx.clearRect(0, 0, width, height);
    if (effect === 'none') return;

    if (advance) tick += 0.018;
    const dark = isDark();

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];

      if (advance) {
        if (effect === 'snow') {
          p.y += p.speed * p.depth * 1.35;
          p.x += Math.sin(tick * 0.9 + p.phase) * 0.00032 * p.depth;
        } else if (effect === 'motes') {
          p.y -= p.speed * p.depth * 0.5;
          p.x += Math.cos(tick * 0.6 + p.phase) * 0.00024 * p.depth;
        } else {
          // sparkles: gentle weightless drift
          p.x += p.drift * 0.42 * p.depth;
          p.y += Math.sin(tick * 0.75 + p.phase) * 0.00022 * p.depth;
        }

        if (p.y > 1.04) p.y = -0.04;
        if (p.y < -0.04) p.y = 1.04;
        if (p.x > 1.04) p.x = -0.04;
        if (p.x < -0.04) p.x = 1.04;
      }

      const px = p.x * width;
      const py = p.y * height;
      const pulse = 0.45 + 0.55 * Math.sin(tick * 1.25 + p.phase);

      if (effect === 'snow') {
        const alpha = dark ? 0.28 * pulse + 0.16 : 0.30 * pulse + 0.14;
        ctx.fillStyle = dark
          ? `rgba(244, 247, 252, ${alpha})`
          : `rgba(112, 128, 148, ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r * p.depth, 0, Math.PI * 2);
        ctx.fill();
      } else if (effect === 'sparkles') {
        const alpha = dark ? 0.42 * pulse + 0.08 : 0.36 * pulse + 0.08;
        ctx.fillStyle = dark
          ? `rgba(238, 198, 114, ${alpha})`
          : `rgba(176, 128, 42, ${alpha})`;
        const size = p.r * (0.9 + pulse * 0.45);
        ctx.beginPath();
        ctx.arc(px, py, size * 0.85, 0, Math.PI * 2);
        ctx.fill();
        if (p.depth > 0.86) {
          ctx.strokeStyle = dark
            ? `rgba(248, 224, 162, ${alpha * 0.7})`
            : `rgba(176, 128, 42, ${alpha * 0.6})`;
          ctx.lineWidth = 0.9;
          const arm = size * 2.1;
          ctx.beginPath();
          ctx.moveTo(px - arm, py);
          ctx.lineTo(px + arm, py);
          ctx.moveTo(px, py - arm);
          ctx.lineTo(px, py + arm);
          ctx.stroke();
        }
      } else {
        const alpha = dark ? 0.22 * pulse + 0.05 : 0.24 * pulse + 0.05;
        ctx.fillStyle = dark
          ? `rgba(234, 224, 198, ${alpha})`
          : `rgba(148, 126, 94, ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r * 1.15, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function loop() {
    drawFrame(true);
    rafId = requestAnimationFrame(loop);
  }

  function setEffect(nextEffect) {
    effect = nextEffect || 'motes';
    if (reducedMotion) drawFrame(false);
  }

  window.addEventListener('resize', resize);
  resize();
  if (!reducedMotion) {
    loop();
  } else {
    drawFrame(false);
  }

  return {
    setEffect,
    redraw: () => drawFrame(false),
    destroy: () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    }
  };
}
