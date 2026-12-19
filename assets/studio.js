(function () {
  const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".nav a").forEach((a) => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (href === path || (path === "" && href === "index.html")) {
      a.classList.add("active");
    }
  });

  let audioCtx = null;

  function playBubbleSound() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(690, now + 0.085);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.12);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.13);
    } catch (_) {}
  }

  function spawnBubbles(x, y) {
    const offsets = [
      [0, 0],
      [-14, -10],
      [15, -8],
      [0, 14]
    ];

    offsets.forEach(([dx, dy], idx) => {
      const bubble = document.createElement("span");
      bubble.className = "click-bubble";
      bubble.style.left = `${x + dx}px`;
      bubble.style.top = `${y + dy}px`;
      bubble.style.animationDuration = `${0.38 + idx * 0.06}s`;
      document.body.appendChild(bubble);
      bubble.addEventListener("animationend", () => bubble.remove(), { once: true });
    });
  }

  document.addEventListener("pointerdown", (e) => {
    const x = typeof e.clientX === "number" ? e.clientX : window.innerWidth / 2;
    const y = typeof e.clientY === "number" ? e.clientY : window.innerHeight / 2;
    spawnBubbles(x, y);
    playBubbleSound();
  }, { passive: true });
})();
