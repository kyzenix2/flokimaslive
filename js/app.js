/* Floki's Christmas ($FLOKIMAS) - site behaviour */
(function () {
  "use strict";
  const C = window.FLOKIMAS_CONFIG || {};
  const ca = String(C.CA || "").trim();
  const hasCa = /^0x[a-fA-F0-9]{40}$/.test(ca);

  // ---- Contract address ----
  document.querySelectorAll("[data-ca]").forEach(el => {
    const parts = el.querySelectorAll("span");
    if (hasCa && parts.length === 2 && ca.length === 42) { parts[0].textContent = ca.slice(0, 22); parts[1].textContent = ca.slice(22); return; }
    el.textContent = hasCa ? ca : "TBA (Launching on Ethereum)";
  });
  document.querySelectorAll("[data-tba-note]").forEach(el => { el.hidden = hasCa; });
  document.querySelectorAll("[data-status]").forEach(el => {
    el.textContent = hasCa ? "Live on Ethereum" : "Launching soon";
    el.classList.toggle("live", hasCa);
  });

  // ---- Trade / explorer links (Ethereum only) ----
  const uni = C.UNISWAP_BASE || "https://app.uniswap.org/swap?chain=mainnet";
  document.querySelectorAll("[data-trade]").forEach(a => { a.href = hasCa ? uni + "&outputCurrency=" + ca : uni; });
  document.querySelectorAll("[data-etherscan]").forEach(a => { a.href = hasCa ? (C.ETHEREUM_BASE || "https://etherscan.io/token/") + ca : "https://etherscan.io/"; });
  document.querySelectorAll("[data-dexscreener]").forEach(a => { a.href = hasCa ? (C.DEXSCREENER_BASE || "https://dexscreener.com/ethereum/") + ca : "https://dexscreener.com/ethereum"; });

  // ---- Socials (hidden until provided) ----
  const wire = (sel, url) => {
    const ok = typeof url === "string" && /^https?:\/\//.test(url.trim());
    document.querySelectorAll(sel).forEach(a => { if (ok) { a.href = url.trim(); a.hidden = false; } else { a.hidden = true; } });
  };
  wire('[data-social="x"]', C.X_URL);
  wire('[data-social="tg"]', C.TG_URL);

  // ---- Copy ----
  const toast = document.getElementById("toast");
  let t;
  const showToast = msg => { if (!toast) return; toast.textContent = msg; toast.classList.add("show"); clearTimeout(t); t = setTimeout(() => toast.classList.remove("show"), 1800); };
  document.querySelectorAll("[data-copy]").forEach(btn => {
    btn.addEventListener("click", async () => {
      if (!hasCa) { showToast("Contract address coming soon. Launching on Ethereum."); return; }
      try { await navigator.clipboard.writeText(ca); }
      catch (e) {
        const ta = document.createElement("textarea"); ta.value = ca; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); } catch (_) {}
        ta.remove();
      }
      const label = btn.querySelector("[data-copy-label]");
      if (label) { const old = label.textContent; label.textContent = "Copied"; setTimeout(() => label.textContent = old, 1500); }
      showToast("Contract address copied");
    });
  });

  // ---- Nav ----
  const nav = document.getElementById("nav");
  const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 12);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const menuBtn = document.getElementById("menuBtn");
  const menu = document.getElementById("mobileMenu");
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => {
      const open = !menu.classList.contains("open");
      menu.classList.toggle("open", open); menu.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("open"); menu.hidden = true; menuBtn.setAttribute("aria-expanded", "false"); }));
  }

  // ---- Reveal on scroll ----
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(el => io.observe(el));
  } else { items.forEach(el => el.classList.add("in")); }
  // Safety net: never leave content hidden if the observer does not fire.
  setTimeout(() => items.forEach(el => el.classList.add("in")), 2500);

  // ---- Year ----
  const y = document.getElementById("year"); if (y) y.textContent = String(new Date().getFullYear());

  // ---- Snow ----
  const canvas = document.getElementById("snow");
  if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = canvas.getContext("2d");
    let w, h, flakes = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(140, Math.max(40, w / 12)));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2.2 + 0.6,
        vy: Math.random() * 0.7 + 0.25, vx: Math.random() * 0.4 - 0.2, o: Math.random() * 0.5 + 0.25, p: Math.random() * Math.PI * 2
      }));
    };
    let tick = 0;
    const draw = () => {
      tick += 0.01;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.vy; f.x += f.vx + Math.sin(tick + f.p) * 0.25;
        if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
        if (f.x > w + 4) f.x = -4; if (f.x < -4) f.x = w + 4;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255," + f.o + ")"; ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    window.addEventListener("resize", resize); resize(); draw();
  }
})();
