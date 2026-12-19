(function () {
  const SMARTLINK = "https://araplhn.org/4/3f49bde02a765adc852a55b669fb7992";
  const SOCIAL_BAR = "https://bauval.org/14/699f4e1f435bbaf1ff2ed2197d5aa1ef";
  const NATIVE_SRC = "https://bauval.org/21/4ac1756922366c933fb2a00b428e99bd";
  const NATIVE_ID = "container-4ac1756922366c933fb2a00b428e99bd";

  // Mobile menu
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navlinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => navLinks.classList.remove("open"))
    );
  }

  // Active nav highlight
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navlinks a").forEach((a) => {
    if (a.getAttribute("href")?.endsWith(page)) a.classList.add("active");
  });

  // Loud synthesized click tone (Web Audio)
  let audioCtx;
  function clickSound() {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const t = audioCtx.currentTime;
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(680, t);
      o.frequency.exponentialRampToValueAtTime(240, t + 0.48);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.28, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
      o.connect(g);
      g.connect(audioCtx.destination);
      o.start(t);
      o.stop(t + 0.62);
    } catch (_) {}
  }

  // Bubble trail
  function bubbles(x, y) {
    for (let i = 0; i < 18; i++) {
      const b = document.createElement("i");
      const s = 9 + Math.random() * 25;
      const a = Math.random() * Math.PI * 2;
      const d = 110 + Math.random() * 240;
      b.className = "bubble";
      b.style.cssText = `width:${s}px;height:${s}px;left:${x - s / 2}px;top:${y - s / 2}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d - 45}px;animation-delay:${Math.random() * 0.2}s`;
      document.body.appendChild(b);
      setTimeout(() => b.remove(), 1900);
    }
  }

  document.addEventListener(
    "pointerdown",
    (e) => {
      clickSound();
      bubbles(e.clientX, e.clientY);
    },
    { passive: true }
  );

  // Inject Native Banner + Social Bar on every page
  const nativeHost = document.getElementById("adNativeSlot");
  if (nativeHost) {
    nativeHost.innerHTML = `<script async fetchpriority="high" data-cfasync="false" src="${NATIVE_SRC}"></script><div id="${NATIVE_ID}"></div>`;
  }
  const sb = document.createElement("script");
  sb.setAttribute("data-cfasync", "false");
  sb.src = SOCIAL_BAR;
  document.body.appendChild(sb);

  // Wire smartlink buttons if present
  document.querySelectorAll("[data-smartlink]").forEach((el) => {
    el.href = SMARTLINK;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });
})();
