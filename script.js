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
  const previous = {};

  function getOffset(date) {
    const minutes = -date.getTimezoneOffset();
    const sign = minutes >= 0 ? "+" : "−";
    const absolute = Math.abs(minutes);
    return `UTC${sign}${String(Math.floor(absolute / 60)).padStart(2, "0")}:${String(absolute % 60).padStart(2, "0")}`;
  }

  function setAnimated(element, value, key) {
    if (previous[key] !== undefined && previous[key] !== value) {
      element.classList.remove("tick");
      void element.offsetWidth;
      element.classList.add("tick");
    }
    element.textContent = value;
    previous[key] = value;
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
  window.setInterval(updateClock, 200);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) updateClock(); });
})();
