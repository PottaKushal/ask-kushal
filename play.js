// Homepage toys: the flipping portrait.
(function () {
  var photo = document.querySelector(".portrait");
  if (photo) photo.addEventListener("click", function () {
    photo.classList.add("used");
    photo.classList.toggle("flipped");
  });

})();

// Divider drawn as a simulated training run: noisy loss that settles.
(function () {
  var curve = document.querySelector(".curve");
  if (!curve) return;
  var svg = curve.querySelector("svg"), path = svg.querySelector("path"),
      dot = svg.querySelector("circle"), note = curve.querySelector("span");
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var losses = [], frame = 0, STEPS = 160, EPOCHS = 40;

  function sample() {
    losses = [];
    for (var i = 0; i <= STEPS; i++) {
      var x = i / STEPS, noise = (Math.random() - .5) * .3 * Math.pow(1 - x, 1.6);
      losses.push(Math.max(.04, .06 + .88 * Math.exp(-4 * x) + noise));
    }
  }
  function draw(upto) {
    var w = svg.clientWidth, h = svg.clientHeight, d = "", px = 0, py = 0;
    for (var i = 0; i <= upto; i++) {
      px = w * i / STEPS; py = h - losses[i] * h;
      d += (i ? "L" : "M") + px.toFixed(1) + " " + py.toFixed(1);
    }
    path.setAttribute("d", d);
    dot.setAttribute("cx", px); dot.setAttribute("cy", py);
    note.textContent = "epoch " + Math.round(EPOCHS * upto / STEPS) + " \u00b7 loss " +
      losses[upto].toFixed(2) + " \u00b7 simulated, click to retrain";
  }
  function train() {
    cancelAnimationFrame(frame);
    sample();
    if (still) return draw(STEPS);
    var start = null;
    frame = requestAnimationFrame(function step(now) {
      start = start || now;
      var k = Math.min(1, (now - start) / 3200);
      draw(Math.round(k * STEPS));
      if (k < 1) frame = requestAnimationFrame(step);
    });
  }
  train();
  curve.addEventListener("click", train);
  addEventListener("resize", function () { draw(STEPS); });
})();
