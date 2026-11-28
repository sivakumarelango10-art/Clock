(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const elements = {
    hours: $("hours"), minutes: $("minutes"), seconds: $("seconds"),
    period: $("period"), location: $("location"), date: $("date"),
    timezone: $("timezone"), offset: $("offset"), year: $("year")
  };
  const timeZone = (() => {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "Local time"; }
    catch { return "Local time"; }
  })();
  const timeFormatter = new Intl.DateTimeFormat(undefined, {
    hour: "numeric", minute: "2-digit", second: "2-digit", hour12: true
  });
  const dateFormatter = new Intl.DateTimeFormat(undefined, {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });
  const zoneFormatter = new Intl.DateTimeFormat(undefined, { timeZoneName: "long" });
  const previous = Object.create(null);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function getOffset(date) {
    const minutes = -date.getTimezoneOffset();
    const sign = minutes >= 0 ? "+" : "−";
    const absolute = Math.abs(minutes);
    return `UTC${sign}${String(Math.floor(absolute / 60)).padStart(2, "0")}:${String(absolute % 60).padStart(2, "0")}`;
  }

  // A short, eased vertical roll gives each changed number a soft mechanical glide.
  function setAnimated(element, value, key) {
    if (previous[key] === value) return;
    const hasPreviousValue = previous[key] !== undefined;
    element.textContent = value;
    previous[key] = value;

    if (!hasPreviousValue || reduceMotion.matches || typeof element.animate !== "function") return;

    element.getAnimations().forEach(animation => animation.cancel());
    element.animate(
      [
        { opacity: 0.28, transform: "translate3d(0, 13px, 0) rotateX(-16deg) scale(.985)", filter: "blur(3px)" },
        { opacity: 1, transform: "translate3d(0, 0, 0) rotateX(0) scale(1)", filter: "blur(0)" }
      ],
      {
        duration: 520,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        fill: "none"
      }
    );
  }

  function updateClock() {
    const now = new Date();
    const parts = Object.fromEntries(timeFormatter.formatToParts(now).map(part => [part.type, part.value]));
    setAnimated(elements.hours, (parts.hour || "12").padStart(2, "0"), "hours");
    setAnimated(elements.minutes, parts.minute || "00", "minutes");
    setAnimated(elements.seconds, parts.second || "00", "seconds");
    elements.period.textContent = (parts.dayPeriod || "").toUpperCase();
    elements.date.textContent = dateFormatter.format(now);
    elements.offset.textContent = getOffset(now);
    const zoneName = zoneFormatter.formatToParts(now).find(part => part.type === "timeZoneName")?.value;
    elements.timezone.textContent = zoneName || timeZone;
    elements.location.textContent = timeZone.replaceAll("_", " ");
  }

  elements.year.textContent = `© ${new Date().getFullYear()}`;
  updateClock();
  // Poll lightly so the display remains aligned even after a sleeping/background tab.
  window.setInterval(updateClock, 100);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) updateClock();
  });
})();
