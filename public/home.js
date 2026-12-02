/* Decorative, local-only landing page. No telemetry, credentials or network calls. */
(() => {
  'use strict';
  if (['#experiment', '#environment', '#archive', '#help'].includes(location.hash)) {
    location.replace('/index.html' + location.hash);
    return;
  }
  const canvas = document.getElementById('network-globe');
  const toggle = document.getElementById('motion-toggle');
  const context = canvas?.getContext('2d', { alpha: true });
  if (!context || !toggle) { if (toggle) toggle.hidden = true; return; }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches;
  let frame = 0, lastFrame = 0, clock = 0;
  let width = 0, height = 0, radius = 0, centerX = 0, centerY = 0;
  const lines = [];
  const toPoint = (latitude, longitude) => ({ x: Math.cos(latitude) * Math.sin(longitude), y: Math.sin(latitude), z: Math.cos(latitude) * Math.cos(longitude) });
  for (let lat = -80; lat <= 80; lat += 10) {
    const points = [];
    for (let step = 0; step <= 96; step++) points.push(toPoint(lat * Math.PI / 180, step * Math.PI / 48));
    lines.push(points);
  }
  for (let lon = 0; lon < 360; lon += 12) {
    const points = [];
    for (let step = 0; step <= 64; step++) points.push(toPoint(-Math.PI / 2 + step * Math.PI / 64, lon * Math.PI / 180));
    lines.push(points);
  }
  const nodes = Array.from({ length: 35 }, (_, i) => toPoint(Math.sin(i * 2.19) * 1.15, i * 2.39996));
  const stars = Array.from({ length: 56 }, (_, i) => ({ x: ((i * 137.508 + 173) % 997) / 997, y: ((i * 79.31 + 99) % 613) / 613, r: i % 9 === 0 ? 1.1 : .5 }));

  function project(point, angle) {
    const x = point.x * Math.cos(angle) + point.z * Math.sin(angle);
    const z = point.z * Math.cos(angle) - point.x * Math.sin(angle);
    const y = point.y * .97 - z * .24;
    const depth = point.y * .24 + z * .97;
    const tilt = -.23, perspective = 1 / (1 - depth * .12);
    return { x: centerX + (x * Math.cos(tilt) - y * Math.sin(tilt)) * radius * perspective, y: centerY + (x * Math.sin(tilt) + y * Math.cos(tilt)) * radius * perspective, z: depth };
  }
  function strokeCurve(points, front, angle) {
    context.beginPath();
    let drawing = false;
    for (const point of points) {
      const p = project(point, angle);
      if ((p.z > -.06) !== front) { drawing = false; continue; }
      if (!drawing) { context.moveTo(p.x, p.y); drawing = true; } else context.lineTo(p.x, p.y);
    }
    context.stroke();
  }
  function draw() {
    context.clearRect(0, 0, width, height);
    for (const star of stars) {
      context.fillStyle = star.r > 1 ? '#aec8b586' : '#6a95855d';
      context.beginPath();context.arc(star.x * width, star.y * height, star.r, 0, Math.PI * 2);context.fill();
    }
    const angle = .42 + clock * .0000216;
    const atmosphere = context.createRadialGradient(centerX, centerY, radius * .65, centerX, centerY, radius * 1.13);
    atmosphere.addColorStop(0, '#22593d00');atmosphere.addColorStop(.64, '#4ec88b07');atmosphere.addColorStop(.82, '#76eacb13');atmosphere.addColorStop(1, '#76eacb00');
    context.fillStyle = atmosphere;context.fillRect(0, 0, width, height);
    context.lineWidth = .6;context.strokeStyle = '#5bbd9226';
    for (const line of lines) strokeCurve(line, false, angle);
    context.lineWidth = .75;context.strokeStyle = '#78d9b469';
    for (const line of lines) strokeCurve(line, true, angle);

    // A few long arcs give the sphere topology without implying actual activity.
    context.lineWidth = 1.05;context.strokeStyle = '#b4eed391';
    for (const index of [5, 11, 24, 37]) strokeCurve(lines[index], true, angle);
    nodes.forEach((node, i) => {
      const p = project(node, angle);if (p.z < .12) return;
      const opacity = .5 + Math.sin(clock * .0007 + i) * .18;
      context.fillStyle = `rgba(140,239,191,${opacity * .15})`;context.beginPath();context.arc(p.x, p.y, 7, 0, Math.PI * 2);context.fill();
      context.fillStyle = i % 7 === 0 ? `rgba(243,209,140,${opacity + .2})` : `rgba(160,245,205,${opacity + .2})`;
      context.beginPath();context.arc(p.x, p.y, i % 7 === 0 ? 2 : 1.3, 0, Math.PI * 2);context.fill();
    });
    // An amber edge light balances the green mesh, similar to an illuminated orbit.
    const edge = context.createRadialGradient(centerX + radius * .74, centerY - radius * .32, 0, centerX + radius * .74, centerY - radius * .32, radius * .53);
    edge.addColorStop(0, '#e4bb6d22');edge.addColorStop(.35, '#a7834911');edge.addColorStop(1, '#b3894700');context.fillStyle = edge;context.fillRect(0, 0, width, height);
  }
  function resize() {
    const rect = canvas.getBoundingClientRect();width = rect.width;height = rect.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.round(width * dpr));canvas.height = Math.max(1, Math.round(height * dpr));context.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (width <= 600) { radius = 310;centerX = width * .52;centerY = height * .81; }
    else { radius = Math.min(width * .52, 920);centerX = width * .53;centerY = height * .98; }
    draw();
  }
  function tick(now) {
    if (paused || document.hidden) { frame = 0;return; }
    if (now - lastFrame >= 1000 / 30) { clock += lastFrame ? Math.min(now - lastFrame, 80) : 0;lastFrame = now;draw(); }
    frame = requestAnimationFrame(tick);
  }
  function updateMotion() {
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.setAttribute('aria-label', paused ? '播放背景动效' : '暂停背景动效');
    toggle.querySelector('span').textContent = paused ? '播放动效' : '暂停动效';
    toggle.querySelector('path').setAttribute('d', paused ? 'm5 3 7 5-7 5V3Z' : 'M5 3v10M11 3v10');
    cancelAnimationFrame(frame);frame = 0;lastFrame = 0;
    if (!paused && !document.hidden) frame = requestAnimationFrame(tick);
  }
  toggle.addEventListener('click', () => { paused = !paused;updateMotion(); });
  reduced.addEventListener('change', event => { paused = event.matches;updateMotion(); });
  document.addEventListener('visibilitychange', updateMotion);
  window.addEventListener('pagehide', () => { cancelAnimationFrame(frame);frame = 0; });
  window.addEventListener('pageshow', updateMotion);
  let resizeFrame = 0;
  window.addEventListener('resize', () => { cancelAnimationFrame(resizeFrame);resizeFrame = requestAnimationFrame(resize); });
  resize();document.body.classList.add('canvas-ready');updateMotion();
})();
