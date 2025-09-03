
function updateClock() {
  let now = new Date();
  let timeString = now.toLocaleTimeString("uz-UZ", { hour12: false });
  let dateString = now.toLocaleDateString("uz-UZ");
  document.getElementById("clock").textContent = `${dateString} | ${timeString}`;
}
setInterval(updateClock, 1000);
updateClock();


let stopwatchInterval;
let startTime;
let elapsedTime = 0;

function updateStopwatch() {
  const currentTime = Date.now();
  const timePassed = currentTime - startTime + elapsedTime;

  let minutes = Math.floor(timePassed / 60000);
  let seconds = Math.floor((timePassed % 60000) / 1000);
  let milliseconds = timePassed % 1000;

  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
  document.getElementById("milliseconds").textContent = String(milliseconds).padStart(3, "0");
}

function startStopwatch() {
  if (!stopwatchInterval) {
    startTime = Date.now();
    stopwatchInterval = setInterval(updateStopwatch, 10);
  }
}

function stopStopwatch() {
  clearInterval(stopwatchInterval);
  stopwatchInterval = null;
  elapsedTime += Date.now() - startTime;
}

function resetStopwatch() {
  clearInterval(stopwatchInterval);
  stopwatchInterval = null;
  elapsedTime = 0;
  document.getElementById("minutes").textContent = "00";
  document.getElementById("seconds").textContent = "00";
  document.getElementById("milliseconds").textContent = "000";
}
