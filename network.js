const networkCanvas = document.getElementById("network");

if (networkCanvas) {
  const ctx = networkCanvas.getContext("2d");
  const site = document.querySelector(".site");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mouse = { x: -999, y: -999 };
  let nodes = [];
  let width = 0;
  let height = 0;
  let frameId = 0;

  function networkColor() {
    return site?.classList.contains("light") ? "15, 95, 108" : "139, 229, 230";
  }

  function line(a, b, opacity, color) {
    ctx.strokeStyle = `rgba(${color}, ${opacity})`;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  function drawFrame(advance) {
    ctx.clearRect(0, 0, width, height);
    const color = networkColor();

    nodes.forEach((node, i) => {
      if (advance) {
        node.x = (node.x + node.vx + width) % width;
        node.y = (node.y + node.vy + height) % height;
      }

      ctx.fillStyle = `rgba(${color}, 0.6)`;
      ctx.beginPath();
      ctx.arc(node.x, node.y, 1.8, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const d = Math.hypot(node.x - nodes[j].x, node.y - nodes[j].y);
        if (d < 120) line(node, nodes[j], 0.25 * (1 - d / 120), color);
      }

      if (!reducedMotion.matches) {
        const d = Math.hypot(node.x - mouse.x, node.y - mouse.y);
        if (d < 180) line(node, mouse, 0.6 * (1 - d / 180), color);
      }
    });
  }

  function animate() {
    drawFrame(true);
    frameId = requestAnimationFrame(animate);
  }

  function updateMotion() {
    cancelAnimationFrame(frameId);
    frameId = 0;
    mouse.x = mouse.y = -999;
    drawFrame(false);
    if (!reducedMotion.matches) frameId = requestAnimationFrame(animate);
  }

  function resize() {
    cancelAnimationFrame(frameId);
    frameId = 0;
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = window.devicePixelRatio || 1;
    networkCanvas.width = Math.round(width * dpr);
    networkCanvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(90, Math.floor(width / 14));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
    }));
    updateMotion();
  }

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (event) => {
    if (reducedMotion.matches) return;
    mouse.x = event.clientX;
    mouse.y = event.clientY;
  });
  document.documentElement.addEventListener("pointerleave", () => {
    mouse.x = mouse.y = -999;
  });
  if (reducedMotion.addEventListener) {
    reducedMotion.addEventListener("change", updateMotion);
  } else {
    reducedMotion.addListener(updateMotion);
  }
  if (site) {
    new MutationObserver(() => drawFrame(false)).observe(site, {
      attributes: true,
      attributeFilter: ["class"],
    });
  }

  resize();
}
