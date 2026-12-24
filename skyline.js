// Original pixel art: Penn and Philadelphia landmarks, drawn on a canvas.
(function () {
  var canvas = document.getElementById("skyline");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var W = 0, H = 0, ink, faint, mono = '"Geist Mono", ui-monospace, monospace', visible = true;
  // Penn and Philadelphia in pixels. Positions are in blocks: across from the centre, up from the ground.
  function skyline(small, t) {
    var u = small ? 1.7 : 2.25, ground = H - (small ? 6 : 18), cx = Math.round(W / 2);
    function r(x, y, w, h, color) { ctx.fillStyle = color; ctx.fillRect(cx + x * u, ground - (y + h) * u, w * u, h * u); }
    function roof(x, y, w, color) { for (var i = 0; w - 2 * i > 0; i++) r(x + i, y + i, w - 2 * i, 1, color); }
    function lights(x, y, cols, rows, k) {
      for (var i = 0; i < cols; i++) for (var j = 0; j < rows; j++)
        r(x + i * 3, y + j * 4, 1, 2, (i * 5 + j * 3 + k + Math.floor(t / 1600)) % 7 === 0 ? "#fff1b8" : "#d99a3d");
    }
    ctx.globalAlpha = 1;
    // low rooftops behind everything
    for (var i = -130, n = 0; i < 130; n++) { var w = 7 + (n * 5) % 6; r(i, 0, w, 4 + (n * 7) % 7, "#1d2433"); i += w + 1; }
    if (!small) {
      // City Hall, with William Penn on top
      r(-108, 0, 30, 12, "#8d8069"); roof(-108, 12, 8, "#5c6b73"); roof(-86, 12, 8, "#5c6b73"); lights(-105, 2, 9, 2, 1);
      r(-97, 12, 8, 18, "#a3957a"); r(-95, 22, 4, 4, "#fff1b8"); r(-93.5, 23, 1, 2, "#333333");
      r(-96, 30, 6, 2, "#8d8069"); roof(-95, 32, 4, "#5c6b73"); r(-93.5, 34, 1, 4, "#cbb98f"); r(-94, 36, 2, 1, "#cbb98f");
    }
    // College Hall: green stone, two wings and a middle tower, flying PENN
    r(-60, 0, 36, 13, "#5d7a68"); roof(-62, 13, 12, "#8a3b34"); roof(-34, 13, 12, "#8a3b34");
    r(-48, 0, 12, 21, "#6c8b77"); roof(-49, 21, 14, "#8a3b34"); r(-43.5, 16, 3, 3, "#fff1b8"); r(-43.5, 0, 3, 5, "#3a2a22");
    lights(-58, 2, 4, 3, 2); lights(-34, 2, 4, 3, 5);
    r(-42.5, 28, 1, 8, "#bbbbbb"); r(-41.5, 31, 13, 5, "#b3132b");
    ctx.fillStyle = "#ffffff"; ctx.font = "700 " + 3.6 * u + "px " + mono; ctx.textAlign = "left"; ctx.textBaseline = "middle";
    ctx.fillText("PENN", cx - 39.5 * u, ground - 33.3 * u);
    // the LOVE sculpture on Locust Walk
    var L = { L: ["100", "100", "100", "100", "111"], O: ["111", "101", "101", "101", "111"], V: ["101", "101", "101", "101", "010"], E: ["111", "100", "111", "100", "111"] };
    [["L", 13, 11], ["O", 20, 11], ["V", 13, 4], ["E", 20, 4]].forEach(function (g) {
      L[g[0]].forEach(function (row, y) { row.split("").forEach(function (c, x) { if (c === "1") r(g[1] + x * 2, g[2] + 5 - y * 1.25, 2, 1.3, "#e23b3b"); }); });
    });
    r(12, 0, 17, 3, "#777777");
    // Fisher Fine Arts Library: red brick and a tower
    r(36, 0, 22, 14, "#9c3b2e"); roof(35, 14, 16, "#5b2720"); r(52, 0, 10, 27, "#ad4432"); roof(51, 27, 12, "#5b2720");
    r(55.5, 20, 3, 4, "#fff1b8"); r(41, 0, 4, 6, "#3a2a22"); lights(38, 8, 5, 1, 3); lights(54, 3, 2, 4, 4);
    if (!small) {
      // Liberty Place and the Comcast tower
      [[72, 30], [86, 24]].forEach(function (b, k) {
        r(b[0], 0, 11, b[1], "#33558a"); r(b[0] + 1, b[1], 9, 3, "#3f66a3"); r(b[0] + 3, b[1] + 3, 5, 3, "#4a77bb");
        r(b[0] + 4.5, b[1] + 6, 2, 3, "#8fb4e8"); r(b[0] + 5, b[1] + 9, 1, 4, "#8fb4e8"); lights(b[0] + 2, 3, 3, Math.floor(b[1] / 4) - 1, k);
      });
      r(101, 0, 10, 42, "#41607f"); r(101, 40, 10, 2, "#8fb4e8"); lights(103, 3, 3, 9, 6);
      ctx.fillStyle = faint; ctx.font = "10px " + mono; ctx.textAlign = "center";
      [["City Hall", -93], ["College Hall", -42], ["LOVE", 20], ["Fisher", 49], ["Liberty", 84]].forEach(function (l) {
        ctx.fillText(l[0], cx + l[1] * u, H - 7);
      });
    }
    ctx.globalAlpha = 0.6; ctx.fillStyle = ink; ctx.fillRect(0, ground, W, 1); ctx.globalAlpha = 1;
  }
  function draw(t) { ctx.clearRect(0, 0, W, H); skyline(W < 600, t); }
  function redraw() {
    var s = getComputedStyle(document.documentElement);
    ink = s.getPropertyValue("--ink").trim(); faint = s.getPropertyValue("--faint").trim();
    var box = canvas.getBoundingClientRect(), ratio = window.devicePixelRatio || 1;
    W = box.width; H = box.height; canvas.width = W * ratio; canvas.height = H * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw(still ? 0 : performance.now());
  }
  function loop(t) { if (visible) draw(t); requestAnimationFrame(loop); }
  addEventListener("resize", redraw);
  document.addEventListener("themechange", redraw);
  new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(canvas);
  redraw();
  if (document.fonts) document.fonts.ready.then(redraw);
  if (!still) requestAnimationFrame(loop);
})();
