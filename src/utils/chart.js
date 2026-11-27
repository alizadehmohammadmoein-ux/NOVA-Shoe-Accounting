// ساخت مسیر هموار (Catmull-Rom → Bézier) از نقاط [{x, y}]
export function smoothPath(points, tension = 0.18) {
  if (points.length < 2) return '';
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) * tension;
    const c1y = p1.y + (p2.y - p0.y) * tension;
    const c2x = p2.x - (p3.x - p1.x) * tension;
    const c2y = p2.y - (p3.y - p1.y) * tension;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x} ${p2.y}`;
  }
  return d;
}

// نگاشت مقادیر به مختصات؛ نقطهٔ اول در سمت راست (جهت RTL)
export function toPoints(values, { width, height, padX = 0, padY = 0, min, max, rtl = false }) {
  const lo = min ?? Math.min(...values);
  const hi = max ?? Math.max(...values);
  const span = hi - lo || 1;
  const step = (width - padX * 2) / (values.length - 1);
  return values.map((v, i) => {
    const offset = i * step;
    return {
      x: +(rtl ? width - padX - offset : padX + offset).toFixed(1),
      y: +(height - padY - ((v - lo) / span) * (height - padY * 2)).toFixed(1),
    };
  });
}
