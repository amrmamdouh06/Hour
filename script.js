const framEl = document.getElementById("fram");

function renderTime() {
  let hour = new Date().getHours();
  let min = new Date().getMinutes();
  let sec = new Date().getSeconds();

  hour = hour % 12;
  hour = hour ? hour : 12; // the hour '0' should be '12'

  const text = hour + " : " + min + " : " + sec;
  framEl.innerHTML = text;

  // Keep last rendered value so a refresh never shows an empty state
  try {
    localStorage.setItem("hour_text", text);
  } catch (_) {}
}

// Paint immediately from localStorage (fixes blank on refresh)
try {
  const cached = localStorage.getItem("hour_text");
  if (cached) framEl.innerHTML = cached;
} catch (_) {}

renderTime();
setInterval(renderTime, 1000);

