(function () {
  "use strict";

  const COUNTDOWN_SEC = 0; 
  const _k = new URLSearchParams(location.search).get("key");
  const DEST = "launch.html?v=hen1404-v1&log=1&afterglow=run&mode=kpstep&g=drain:16&g=drainsz:0x4000" + (_k ? "&key=" + encodeURIComponent(_k) : "");

  const countEl = document.getElementById("count"); 
  const content = document.querySelector(".content");

  function guardOk() {
    return true; 
  }

  
  const btn = document.createElement("button");
  btn.id = "startBtn";
  btn.textContent = "SET SAIL — LAUNCH";
  btn.style.display = "none"; 
  if (content) content.appendChild(btn);

  
  function go() {
    if (countEl) countEl.textContent = "[ SETTING SAIL... ]";
    if (btn) btn.disabled = true;
    location.href = DEST;
  }

  
  if (!guardOk()) {
    if (countEl) countEl.textContent = "[ ACCESS DENIED — NAVIGATE FROM ROOT ]";
    return; 
  }

  
  btn.style.display = "";
  btn.addEventListener("click", function () {
    go();
  });

  
  if (countEl) countEl.textContent =
    "By ishinoooModzHEN ready. 14.04 kernel exploit loaded. Click to begin.";
})();