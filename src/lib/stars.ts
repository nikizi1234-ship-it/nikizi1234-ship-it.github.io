type NodePoint = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  z: number;
  r: number;
  phase: number;
  speed: number;
};

export function createStarfield(canvas: HTMLCanvasElement, getIntensity: () => number) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0;
  let h = 0;
  let raf = 0;
  let nodes: NodePoint[] = [];
  const pointer = {x: -9999, y: -9999, nx: 0, ny: 0, cx: 0, cy: 0, active: false};

  const resize = () => {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(130, Math.max(48, Math.floor((w * h) / 12500)));
    nodes = Array.from({length: count}, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      z: 0.3 + Math.random() * 0.7,
      r: 0.7 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      speed: 0.45 + Math.random() * 1.2,
    }));
  };

  const onMove = (e: MouseEvent) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.nx = (e.clientX / Math.max(w, 1) - 0.5) * 2;
    pointer.ny = (e.clientY / Math.max(h, 1) - 0.5) * 2;
    pointer.active = true;
  };

  const onLeave = () => {
    pointer.active = false;
  };

  const tick = (t: number) => {
    const intensity = getIntensity();
    pointer.cx += (pointer.nx - pointer.cx) * 0.04;
    pointer.cy += (pointer.ny - pointer.cy) * 0.04;

    ctx.clearRect(0, 0, w, h);

    const positions: Array<{x: number; y: number; z: number}> = [];
    const drift = 0.4 + intensity * 1.1;

    for (const n of nodes) {
      n.x += n.vx * drift;
      n.y += n.vy * drift;

      if (n.x < -30) n.x = w + 30;
      if (n.x > w + 30) n.x = -30;
      if (n.y < -30) n.y = h + 30;
      if (n.y > h + 30) n.y = -30;

      const px = n.x + pointer.cx * n.z * (14 + intensity * 12);
      const py = n.y + pointer.cy * n.z * (14 + intensity * 12);
      positions.push({x: px, y: py, z: n.z});

      const tw = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(n.phase + (t / 1000) * n.speed));
      ctx.globalAlpha = tw * (0.28 + n.z * 0.55);
      ctx.fillStyle = n.z > 0.76 ? '#bfe0ff' : '#8aa6cf';
      ctx.beginPath();
      ctx.arc(px, py, n.r * n.z, 0, Math.PI * 2);
      ctx.fill();
    }

    // Соединяем ближайшие узлы в лёгкую созвездную/нейронную сеть
    const linkDist = 95 + intensity * 45;
    const linkDistSq = linkDist * linkDist;
    ctx.lineWidth = 0.75;

    for (let i = 0; i < positions.length; i++) {
      const a = positions[i];

      if (pointer.active) {
        const dxp = a.x - pointer.x;
        const dyp = a.y - pointer.y;
        const dpSq = dxp * dxp + dyp * dyp;
        const cursorRadius = 155 + intensity * 60;
        if (dpSq < cursorRadius * cursorRadius) {
          const alpha = (1 - Math.sqrt(dpSq) / cursorRadius) * (0.28 + intensity * 0.24);
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = '#5ce1e6';
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      for (let j = i + 1; j < positions.length; j++) {
        const b = positions[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dSq = dx * dx + dy * dy;
        if (dSq < linkDistSq) {
          const alpha = (1 - Math.sqrt(dSq) / linkDist) * (0.09 + intensity * 0.14);
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = '#6fb6ff';
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(tick);
  };

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseleave', onLeave);
  raf = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
    window.removeEventListener('mousemove', onMove);
    window.removeEventListener('mouseleave', onLeave);
  };
}
