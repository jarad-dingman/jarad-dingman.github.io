// Packets: now and then, a faint pulse travels along the background grid.
(() => {
  // Things to play with
  const FIRST = 1500;          // ms before the first packet
  const GAP = [2000, 4500];    // ms between packets, picked at random
  const MOST = 2;              // packets on screen at once
  const SPEED = 230;           // px per second
  const TAIL = 110;            // px
  const BRIGHT = 0.6;          // 0 to 1
  const PINK = 0.2;            // share of packets in the accent color
  const DROPPED = 0.08;        // share that never arrive

  const CELL = 32;             // matches the grid in style.css
  const canvas = document.createElement("canvas");
  canvas.className = "packets";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas);
  const ctx = canvas.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const article = document.querySelector("article");

  let packets = [], timer = 0, frame = 0, width = 0, height = 0, top = 0;
  const pick = (min, max) => min + Math.random() * (max - min);
  const whole = (min, max) => Math.floor(pick(min, max + 1));

  // Put the canvas over the part of the page on screen, lined up with the grid.
  // It scrolls with the page, so this only happens while no packets are out.
  function place() {
    const scale = devicePixelRatio || 1;
    top = Math.max(0, Math.floor(scrollY / CELL) * CELL);
    width = canvas.clientWidth;
    height = Math.min(innerHeight + CELL, document.body.clientHeight - top);
    canvas.style.top = `${top}px`;
    canvas.style.height = `${height}px`;
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
  }

  // A route is a list of neighboring grid points, with a turn between straight runs.
  function route() {
    const cols = Math.floor((width - 1) / CELL);
    const rows = Math.floor((height - 1) / CELL);
    const first = top ? 0 : 2; // start below the site header
    // On posts, keep clear of the text and the margin notes.
    const text = article?.getBoundingClientRect();
    const notes = [...document.querySelectorAll(".note")].map((note) => note.getBoundingClientRect());
    const onNote = (x, y) => notes.some((n) => x > n.left - 12 && x < n.right + 12 &&
      y > n.top + scrollY - top - 12 && y < n.bottom + scrollY - top + 12);
    const open = (x, y) => x >= 1 && x <= cols && y >= first && y <= rows &&
      !(text && x * CELL > text.left - 12 && x * CELL < text.right + 12) && !onNote(x * CELL, y * CELL);

    for (let tries = 0; tries < 40; tries++) {
      let x = whole(1, cols), y = whole(first, rows), across = Math.random() < 0.5;
      if (!open(x, y)) continue;
      const points = [[x, y]];
      for (let run = whole(2, 4); run > 0; run--, across = !across) {
        const step = Math.random() < 0.5 ? 1 : -1;
        for (let n = whole(3, 9); n > 0; n--) {
          const nx = across ? x + step : x, ny = across ? y : y + step;
          if (!open(nx, ny)) break;
          points.push([x = nx, y = ny]);
        }
      }
      if (points.length >= 8) return points;
    }
    return null;
  }

  function send() {
    if (!packets.length) place();
    const points = route();
    if (!points) return;
    const dropped = Math.random() < DROPPED;
    if (dropped) points.length = Math.ceil(points.length * 0.6);
    const style = getComputedStyle(canvas);
    packets.push({
      points, dropped,
      color: Math.random() < PINK ? style.outlineColor : style.color,
      length: (points.length - 1) * CELL,
      start: performance.now(),
    });
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function at(points, distance) {
    const i = Math.min(Math.floor(distance / CELL), points.length - 2);
    const part = distance / CELL - i, [ax, ay] = points[i], [bx, by] = points[i + 1];
    return [Math.round((ax + (bx - ax) * part) * CELL), Math.round((ay + (by - ay) * part) * CELL)];
  }

  function draw(now) {
    ctx.clearRect(0, 0, width, height);
    packets = packets.filter((p) => {
      const head = Math.max(0, now - p.start) / 1000 * SPEED;
      ctx.fillStyle = p.color;
      for (let d = Math.max(0, head - TAIL); d <= Math.min(head, p.length); d++) {
        const [x, y] = at(p.points, d);
        ctx.globalAlpha = BRIGHT * (1 - (head - d) / TAIL) ** 2;
        ctx.fillRect(x, y, 1, 1);
      }
      if (head < p.length) {
        const [x, y] = at(p.points, head);
        ctx.globalAlpha = BRIGHT;
        ctx.fillRect(x - 1, y - 1, 3, 3);
      }
      // A dropped packet leaves a small x that fades away.
      const after = (head - p.length) / SPEED;
      if (p.dropped && after > 0 && after < 1.5) {
        const [x, y] = at(p.points, p.length);
        ctx.globalAlpha = BRIGHT * (1 - after / 1.5);
        for (let i = -3; i <= 3; i++) {
          ctx.fillRect(x + i, y + i, 1, 1);
          if (i) ctx.fillRect(x + i, y - i, 1, 1);
        }
      }
      return head < p.length + Math.max(TAIL, p.dropped ? SPEED * 1.5 : 0);
    });
    frame = packets.length ? requestAnimationFrame(draw) : 0;
  }

  function wait(ms) {
    timer = setTimeout(() => {
      if (packets.length < MOST) send();
      wait(pick(...GAP));
    }, ms);
  }

  // Stop completely when the tab is hidden or the reader prefers less motion.
  function update() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    frame = 0;
    packets = [];
    ctx.clearRect(0, 0, width, height);
    if (!still.matches && !document.hidden) wait(FIRST);
  }

  addEventListener("resize", update);
  document.addEventListener("visibilitychange", update);
  still.addEventListener("change", update);
  update();
})();
