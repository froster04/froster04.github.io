/* ─── Live clock (Nepal Time, UTC+5:45) ─── */
function updateClock() {
  const now = new Date();
  const npt = new Date(now.getTime() + (5 * 60 + 45) * 60000 - now.getTimezoneOffset() * 60000);
  const t = [npt.getHours(), npt.getMinutes(), npt.getSeconds()]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
  document.getElementById("clock").textContent = t;
  const c2 = document.getElementById("clock2");
  if (c2) c2.textContent = t;
}
updateClock();
setInterval(updateClock, 1000);

/* ─── Scroll reveal ─── */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));