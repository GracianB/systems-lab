/* The atlas renders a projected toroidal shell with four selectable routes. */
(() => {
  const canvas = document.getElementById("lab-field");
  const surface = canvas?.closest(".cover-atlas");
  if (!surface) return;
  let ctx;
  try { ctx = canvas.getContext("2d"); } catch { return; }
  if (!ctx) return;
  const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  const isStatic = () => motion?.matches || window.innerWidth < 768 || typeof requestAnimationFrame !== "function";
  const around = 48, cross = 12;
  const vertices = Array.from({length:around*cross}, (_, i) => {
    const u = Math.floor(i/cross)*Math.PI*2/around, v = i%cross*Math.PI*2/cross;
    const radius = 1 + .34*Math.cos(v);
    return [radius*Math.cos(u),radius*Math.sin(u),.34*Math.sin(v)];
  });
  const facets = vertices.map((_, i) => {
    const next = i - i%cross + (i+1)%cross;
    return [i,next,(next+cross)%vertices.length,(i+cross)%vertices.length];
  });
  const controls = surface.querySelector(".cover-controls");
  let width = 1, height = 1, stageHeight = 1, frame = 0, visible = true, last = 0;
  let pitch = -.38, yaw = -.28, targetX = -.38, targetY = -.28, route = -1;
  const colors = [185,210,265,165];
  const markerSections = [27,42,18,6];
  const routes = [...surface.querySelectorAll(".cover-node")];

  function draw() {
    const light = document.documentElement.dataset.theme === "light";
    const cx = width/2, cy = stageHeight*.54;
    const scale = Math.max(24,Math.min(width*.23,stageHeight*.295));
    const hue = colors[route] ?? 198;
    ctx.clearRect(0,0,width,height);
    const lamp = ctx.createRadialGradient(cx,cy,2,cx,cy,Math.max(4,scale*1.65));
    lamp.addColorStop(0, "hsla(" + hue + ",95%,60%," + (light ? ".22" : ".17") + ")");
    lamp.addColorStop(1,"transparent");
    ctx.fillStyle = lamp;
    ctx.fillRect(0,0,width,height);
    const sx = Math.sin(pitch), cxr = Math.cos(pitch), sy = Math.sin(yaw), cyr = Math.cos(yaw);
    const projected = vertices.map(([x,y,z]) => {
      const px = x*cyr + z*sy, zz = z*cyr - x*sy;
      const py = y*cxr - zz*sx, depth = y*sx + zz*cxr;
      const perspective = 4/(4-depth);
      return [cx+px*scale*perspective,cy+py*scale*perspective,depth];
    });
    facets.map((face,i) => [face,i,face.reduce((sum,id) => sum+projected[id][2],0)])
      .sort((a,b) => a[2] - b[2]).forEach(([face,i,depth]) => {
        const angle = Math.floor(i/cross)*Math.PI*2/around;
        const sheen = Math.max(0,Math.cos(angle-.55)+.15);
        const segment = [3,2,0,1][Math.floor(i/(cross*12))];
        const lit = route < 0 || route === segment;
        const tint = i%cross < 4 ? hue : 258;
        const brightness = light ? 36 : 59 + 26*sheen;
        ctx.beginPath();
        face.forEach((id,j) => ctx[j ? "lineTo" : "moveTo"](projected[id][0],projected[id][1]));
        ctx.closePath();
        ctx.fillStyle = "hsla("+tint+",82%,"+brightness+"%,"+(lit ? .055+sheen*.11 : .024)+")";
        ctx.fill();
        if (i%2 === 0 || depth > 0) {
          ctx.strokeStyle = "hsla("+tint+",86%,"+brightness+"%,"+(lit ? .17+sheen*.38 : .10)+")";
          ctx.lineWidth = .55;
          ctx.stroke();
        }
      });
    ctx.save();
    ctx.translate(cx,cy);
    ctx.rotate(-.27 + yaw*.3);
    ctx.strokeStyle = "hsla("+hue+",80%,"+(light?33:72)+"%,.34)";
    ctx.lineWidth = .8;
    for (const [radius,start] of [[1.63,.32],[1.81,3.55]]) {
      ctx.beginPath();
      ctx.ellipse(0,0,scale*radius,scale*radius*.43,0,start,start+1.6);
      ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = "hsla("+hue+",90%,"+(light?28:70)+"%,.5)";
    ctx.beginPath();
    for (let i=0;i<4;i++) {
      const angle = i*Math.PI/2;
      ctx.moveTo(cx+Math.cos(angle)*scale*.14,cy+Math.sin(angle)*scale*.14);
      ctx.lineTo(cx+Math.cos(angle)*scale*.25,cy+Math.sin(angle)*scale*.25);
    }
    ctx.stroke();

    markerSections.forEach((section, index) => {
      const [x,y] = projected[section*cross];
      const active = route === index;
      const accent = `hsl(${colors[index]}, 85%, ${light ? 32 : 74}%)`;
      ctx.beginPath();
      ctx.arc(x,y,active ? 14 : 11,0,Math.PI*2);
      ctx.fillStyle = active ? accent : light ? "#f5fbff" : "#101923";
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = active ? 2 : 1;
      ctx.stroke();
      ctx.fillStyle = active ? light ? "#fff" : "#101923" : accent;
      ctx.font = "600 10px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(index+1).padStart(2,"0"),x,y);
    });
  }
  function stop() { if (frame) { cancelAnimationFrame(frame); frame = 0; } }
  function tick(time) {
    frame = 0;
    if (time-last >= 32) {
      pitch += (targetX-pitch)*.19;
      yaw += (targetY-yaw)*.19;
      draw(); last = time;
    }
    if (Math.abs(targetX-pitch)+Math.abs(targetY-yaw) > .003) schedule();
  }
  function schedule() {
    if (isStatic()) { pitch = targetX; yaw = targetY; draw(); return; }
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function resize() {
    const bounds = canvas.getBoundingClientRect();
    width = Math.max(1,bounds.width); height = Math.max(1,bounds.height);
    stageHeight = (controls?.offsetTop > 0 ? controls.offsetTop : 0) || height*.58;
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width*ratio); canvas.height = Math.round(height*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    canvas.dataset.motion = isStatic() ? "static" : "animated";
    draw();
  }
  surface.addEventListener("pointermove", e => {
    if (isStatic() || e.pointerType === "touch") return;
    const bounds = canvas.getBoundingClientRect();
    targetX = -.44 + (e.clientY-bounds.top)/height*.48;
    targetY = -.56 + (e.clientX-bounds.left)/width*1.05;
    schedule();
  });
  function focusRoute(index) {
    route = index;
    surface.dataset.activeRoute = index < 0 ? "" : routes[index].hash.slice(1);
    targetX = -.38;
    targetY = index < 0 ? -.28 : (index-1.5)*.24;
    draw();
    schedule();
  }
  routes.forEach((link,index) => {
    link.addEventListener("pointerenter", () => focusRoute(index));
    link.addEventListener("focus", () => focusRoute(index));
    link.addEventListener("blur", () => focusRoute(-1));
  });
  surface.addEventListener("pointerleave", () => {
    focusRoute(routes.indexOf(document.activeElement));
  });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : schedule());
  if (typeof IntersectionObserver === "function") new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) stop();
    else schedule();
  }).observe(canvas);
  if (typeof ResizeObserver === "function") {
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    if (controls) observer.observe(controls);
  } else window.addEventListener("resize",resize);
  if (typeof MutationObserver === "function") new MutationObserver(draw)
    .observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
  motion?.addEventListener?.("change", () => { stop(); resize(); });
  resize();
})();
