/* ─── Live clock (Nepal Time, Asia/Kathmandu) ─── */
const clockFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kathmandu",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});
function updateClock() {
  const t = clockFmt.format(new Date());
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