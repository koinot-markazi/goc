// Scale 1920px stage to viewport width
(function() {
  const stage = document.getElementById("stage");
  const wrap = document.querySelector(".stage-wrap");
  if (!stage || !wrap) return;
  function fit() {
    const w = window.innerWidth;
    const scale = Math.min(1, w / 1920);
    stage.style.transform = "scale(1)";
    const fullHeight = stage.offsetHeight;
    stage.style.transform = "scale(" + scale + ")";
    stage.style.width = "1920px";
    wrap.style.height = (fullHeight * scale) + "px";
  }
  fit();
  window.addEventListener("resize", fit);
  // Re-fit if images load and grow the page
  window.addEventListener("load", fit);
})();
