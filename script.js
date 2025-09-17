// Read URL parameters
const params = new URLSearchParams(window.location.search);
const hours = parseInt(params.get("hours")) || 0;
const minutes = parseInt(params.get("minutes")) || 0;
const seconds = parseInt(params.get("seconds")) || 0;

let totalSeconds = hours * 3600 + minutes * 60 + seconds;
let remaining = totalSeconds;

const circle = document.getElementById("circle");
const timeDisplay = document.getElementById("time");
const popup = document.getElementById("done-popup");
const alarm = document.getElementById("alarm-sound");
const tick = document.getElementById("tick-sound");

const circumference = 2 * Math.PI * 120;

function updateDisplay() {
  const h = Math.floor(remaining / 3600);
  const m = Math.floor((remaining % 3600) / 60);
  const s = remaining % 60;

  let display = "";
  if (h > 0) {
    display = `${h}:${m.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}`;
  } else {
    display = `${m}:${s.toString().padStart(2,"0")}`;
  }
  timeDisplay.textContent = display;

  const offset = circumference - (remaining / totalSeconds) * circumference;
  circle.style.strokeDashoffset = offset;
}

if (totalSeconds > 0) {
  updateDisplay();
  tick.play(); // start ticking sound
  const timer = setInterval(() => {
    remaining--;
    updateDisplay();
    if (remaining <= 0) {
      clearInterval(timer);
      tick.pause();
      tick.currentTime = 0;
      popup.style.display = "flex";
      alarm.play();
    }
  }, 1000);
} else {
  timeDisplay.textContent = "0:00";
}

function closePopup() {
  popup.style.display = "none";
  alarm.pause();
  alarm.currentTime = 0;
}
