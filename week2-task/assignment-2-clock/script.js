const clockTimeEl = document.getElementById("clockTime");
const clockAmPmEl = document.getElementById("clockAmPm");
const clockDateEl = document.getElementById("clockDate");
const formatToggleBtn = document.getElementById("formatToggle");

const daysValEl = document.getElementById("daysVal");
const hoursValEl = document.getElementById("hoursVal");
const minutesValEl = document.getElementById("minutesVal");
const secondsValEl = document.getElementById("secondsVal");
const targetLabelEl = document.getElementById("targetLabel");
const countdownStatusEl = document.getElementById("countdownStatus");
const targetForm = document.getElementById("targetForm");
const targetDateInput = document.getElementById("targetDateInput");
const resetNewYearBtn = document.getElementById("resetNewYearBtn");

let is24Hour = true;

function pad2(num) {
  return String(num).padStart(2, "0");
}

function getNextNewYearDate() {
  const now = new Date();
  return new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
}

function toDatetimeLocalValue(date) {
  const year = date.getFullYear();
  const month = pad2(date.getMonth() + 1);
  const day = pad2(date.getDate());
  const hours = pad2(date.getHours());
  const minutes = pad2(date.getMinutes());
  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

let countdownTarget = getNextNewYearDate();
let customLabel = `New Year ${countdownTarget.getFullYear()}`;

function syncInputToTarget() {
  targetDateInput.value = toDatetimeLocalValue(countdownTarget);
  targetLabelEl.textContent = customLabel;
}

function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = pad2(now.getMinutes());
  const seconds = pad2(now.getSeconds());

  if (is24Hour) {
    clockTimeEl.textContent = `${pad2(hours)}:${minutes}:${seconds}`;
    clockAmPmEl.textContent = "";
  } else {
    const period = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    clockTimeEl.textContent = `${pad2(hours)}:${minutes}:${seconds}`;
    clockAmPmEl.textContent = period;
  }

  clockDateEl.textContent = now.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function updateCountdown() {
  const now = new Date();
  const diffMs = countdownTarget.getTime() - now.getTime();

  if (diffMs <= 0) {
    daysValEl.textContent = "00";
    hoursValEl.textContent = "00";
    minutesValEl.textContent = "00";
    secondsValEl.textContent = "00";
    countdownStatusEl.textContent = `Target reached! (${customLabel})`;
    return;
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  daysValEl.textContent = pad2(days);
  hoursValEl.textContent = pad2(hours);
  minutesValEl.textContent = pad2(minutes);
  secondsValEl.textContent = pad2(seconds);
  countdownStatusEl.textContent = "";
}

function tick() {
  updateClock();
  updateCountdown();
}

formatToggleBtn.addEventListener("click", () => {
  is24Hour = !is24Hour;
  formatToggleBtn.textContent = is24Hour ? "Switch to 12-Hour" : "Switch to 24-Hour";
  updateClock();
});

targetForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!targetDateInput.value) return;

  const parsed = new Date(targetDateInput.value);
  if (Number.isNaN(parsed.getTime())) return;

  countdownTarget = parsed;
  customLabel = parsed.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  targetLabelEl.textContent = customLabel;
  updateCountdown();
});

resetNewYearBtn.addEventListener("click", () => {
  countdownTarget = getNextNewYearDate();
  customLabel = `New Year ${countdownTarget.getFullYear()}`;
  syncInputToTarget();
  updateCountdown();
});

syncInputToTarget();
tick();
setInterval(tick, 1000);
