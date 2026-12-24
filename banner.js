// Original artwork: a ledger on the left, a model on the right, and between them a few facts
// about me, one at a time.
(function () {
  var canvas = document.getElementById("banner");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var W = 0, H = 0, ink, faint, signal, mono, visible = true;
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  var rows = [];
  for (var r = 0; r < 15; r++) {
    var cells = [];
    for (var c = 0; c < 4; c++) cells.push((rnd() * 90000 + 100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ","));
    rows.push(cells);
  }
  var layers = [4, 6, 7, 5, 3];
  var facts = [
    ["2.5 years", "at JPMorgan Chase"],
    ["4.0 GPA", "at Penn"],
    ["4M", "cost centers moved"],
    ["2 papers", "published"],
    ["TA", "discrete math at Penn"]
  ];
  function colors() {
    var s = getComputedStyle(document.documentElement);
    ink = s.getPropertyValue("--ink").trim(); faint = s.getPropertyValue("--faint").trim();
    signal = s.getPropertyValue("--signal").trim(); mono = '"Geist Mono", ui-monospace, monospace';
  }
  function size() {
    var box = canvas.getBoundingClientRect(), ratio = window.devicePixelRatio || 1;
    W = box.width; H = box.height;
    canvas.width = W * ratio; canvas.height = H * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  function node(l, i) {
    var x0 = W * (W < 600 ? 0.75 : 0.64), x1 = W * 0.98;
    var x = x0 + (x1 - x0) * l / (layers.length - 1);
    var y = H / 2 + (i - (layers[l] - 1) / 2) * (H * 0.8 / 6.4);
    return [x, y];
  }
  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    var cx = W / 2, cy = H / 2, small = W < 600;
    var phase = still ? 0.8 : (t / 3600) % 1;           // 0..1, a new fact every 3.6 seconds
    var fact = facts[still ? 0 : Math.floor(t / 3600) % facts.length];

    // ledger: ruled rows drifting slowly, fading towards the middle
    ctx.font = (small ? 8 : 11) + "px " + mono; ctx.textBaseline = "middle";
    var shift = still ? 0 : (t / 90) % 19;
    for (var i = -1; i < rows.length; i++) {
      var y = i * 19 + 19 - shift, row = rows[(i + rows.length) % rows.length];
      var edge = Math.max(0, 1 - Math.abs(y - cy) / (H / 2));
      for (var c = 0; c < (small ? 1 : 4); c++) {
        var x = 4 + c * (small ? 56 : W * 0.085);
        ctx.globalAlpha = Math.min(1, edge * (1.35 - c * 0.2));
        ctx.fillStyle = faint; ctx.fillText(row[c], x, y);
      }
      ctx.globalAlpha = edge * 0.16; ctx.strokeStyle = ink; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, y + 9.5); ctx.lineTo(W * (small ? 0.17 : 0.34), y + 9.5); ctx.stroke();
    }

    // model: a layered graph with signals running towards the figure
    for (var l = 0; l < layers.length - 1; l++)
      for (var a = 0; a < layers[l]; a++)
        for (var b = 0; b < layers[l + 1]; b++) {
          var p = node(l, a), q = node(l + 1, b);
          ctx.globalAlpha = 0.11; ctx.strokeStyle = ink;
          ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
          if (!still && (a * 7 + b * 3 + l) % 11 === 0) {
            var k = 1 - ((t / 2200 + (a + b + l) * 0.13) % 1);
            ctx.globalAlpha = 0.8; ctx.fillStyle = signal;
            ctx.beginPath(); ctx.arc(p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, 1.6, 0, 7); ctx.fill();
          }
        }
    for (var l2 = 0; l2 < layers.length; l2++)
      for (var n = 0; n < layers[l2]; n++) {
        var m = node(l2, n);
        ctx.globalAlpha = 0.85; ctx.fillStyle = ink;
        ctx.beginPath(); ctx.arc(m[0], m[1], small ? 1.8 : 3, 0, 7); ctx.fill();
      }

    // the two threads that meet at the fact
    var half = small ? 58 : 118;
    var from = W * (small ? 0.17 : 0.34), to = W * (small ? 0.75 : 0.64);
    ctx.lineWidth = 1.2; ctx.strokeStyle = signal; ctx.globalAlpha = 0.7;
    var reach = Math.min(1, phase / 0.3);
    ctx.beginPath(); ctx.moveTo(from, cy); ctx.lineTo(from + (cx - half - from) * reach, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(to, cy); ctx.lineTo(to - (to - cx - half) * reach, cy); ctx.stroke();

    var shown = still ? 1 : Math.min(1, phase / 0.12, (1 - phase) / 0.08);
    ctx.textAlign = "center";
    ctx.globalAlpha = shown; ctx.fillStyle = ink;
    ctx.font = "500 " + (small ? 15 : 28) + "px " + mono;
    ctx.fillText(fact[0], cx, cy);
    ctx.strokeStyle = signal; ctx.globalAlpha = 0.45;
    ctx.beginPath(); ctx.ellipse(cx, cy, half, small ? 20 : 38, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * reach); ctx.stroke();
    ctx.globalAlpha = 0.9 * shown; ctx.font = (small ? 8 : 11) + "px " + mono; ctx.fillStyle = faint;
    ctx.fillText(fact[1], cx, cy + (small ? 34 : 60));
    ctx.textAlign = "left"; ctx.globalAlpha = 1;
  }
  function loop(t) { if (visible) draw(t); requestAnimationFrame(loop); }
  function redraw() { colors(); size(); draw(still ? 0 : performance.now()); }
  addEventListener("resize", redraw);
  document.addEventListener("themechange", redraw);
  new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(canvas);
  redraw();
  if (document.fonts) document.fonts.ready.then(redraw);
  if (!still) requestAnimationFrame(loop);
})();
