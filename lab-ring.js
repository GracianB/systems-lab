"use strict";
// Orthographic projection of a torus, drawn on demand with a short eased transition.
function mountRing(canvas) {
  let context;
  try { context = canvas.getContext("2d"); } catch { return () => {}; }
  if (!context) return () => {};
  const major = 1.15, minor = .36, segments = 48, sides = 14;
  const points = Array.from({length: segments * sides}, (_, index) => {
    const u = Math.floor(index / sides) * Math.PI * 2 / segments;
    const v = (index % sides) * Math.PI * 2 / sides;
    return [(major + minor * Math.cos(v)) * Math.cos(u),
      (major + minor * Math.cos(v)) * Math.sin(u), minor * Math.sin(v)];
  });
  let reduce;
  try { reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)"); } catch { /* Static projection remains available. */ }
  const animate = typeof window.requestAnimationFrame === "function" && reduce;
  let angle = 0, target = 0, frame;
  const draw = () => {
    frame = undefined;
    const delta = target - angle;
    angle = !animate || reduce.matches || Math.abs(delta) < .002 ? target : angle + delta * .19;
    const w = canvas.width, h = canvas.height, s = Math.min(w, h) * .28;
    const cos = Math.cos(angle), sin = Math.sin(angle), tilt = .24;
    const projected = points.map(([x, y, z]) => {
      const depth = z * cos - x * sin;
      return [w / 2 + s * (x * cos + z * sin), h / 2 + s * (y * Math.cos(tilt) - depth * Math.sin(tilt)), depth];
    });
    context.clearRect(0, 0, w, h);
    const light = document.documentElement.dataset.theme === "light";
    for (let i = 0; i < projected.length; i++) {
      const [x, y, depth] = projected[i];
      const next = projected[(i + sides) % projected.length];
      const edge = projected[i - i % sides + (i + 1) % sides];
      context.strokeStyle = "rgba(" + (light ? "0,88,108," : "153,224,255,") + (.28 + (depth + 1.51) * .17) + ")";
      context.lineWidth = depth > 0 ? 1.35 : .7;
      context.beginPath();
      context.moveTo(x, y); context.lineTo(next[0], next[1]);
      if (i % 3 === 0) { context.moveTo(x, y); context.lineTo(edge[0], edge[1]); }
      context.stroke();
    }
    if (angle !== target) frame = requestAnimationFrame(draw);
  };
  function resize() {
    const scale = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
    refresh();
  }
  function refresh() {
    if (!animate) draw();
    else if (frame === undefined) frame = requestAnimationFrame(draw);
  }
  if (typeof ResizeObserver === "function") new ResizeObserver(resize).observe(canvas);
  resize();
  if (typeof MutationObserver === "function") new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
  return (degrees) => {
    target = degrees * Math.PI / 180 + .15;
    refresh();
  };
}
