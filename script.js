// Smooth scroll for internal links
document.addEventListener("click", (e) => {
  const target = e.target.closest('a[href^="#"]');
  if (!target) return;

  const href = target.getAttribute("href");
  const el = document.querySelector(href);
  if (!el) return;

  e.preventDefault();
  el.scrollIntoView({ behavior: "smooth", block: "start" });
});

// Dynamic year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Simple looping “log” in hero terminal
const terminalLog = document.getElementById("terminal-log");
if (terminalLog) {
  const lines = [
    "[INFO] Bootstrapping API lab...",
    "[OK] Deadlock simulator ready.",
    "[INFO] Tracking internship pipeline...",
    "[WARN] Unsafe request detected on P2 -> R2.",
    "[OK] All monitored APIs responded under 200ms.",
    "[INFO] New placement opportunity added to pipeline.",
  ];

  let index = 0;

  setInterval(() => {
    const p = document.createElement("p");
    p.textContent = lines[index % lines.length];
    terminalLog.appendChild(p);

    // Keep last ~6 lines
    const all = terminalLog.querySelectorAll("p");
    if (all.length > 6) {
      terminalLog.removeChild(all[0]);
    }

    index += 1;
  }, 2000);
}