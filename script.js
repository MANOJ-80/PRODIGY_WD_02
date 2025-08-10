let startTime, updatedTime, difference, tInterval;
let running = false;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

document.getElementById("startBtn").onclick = start;
document.getElementById("pauseBtn").onclick = pause;
document.getElementById("resetBtn").onclick = reset;
document.getElementById("lapBtn").onclick = lap;

function start() {
    if (!running) {
        startTime = new Date().getTime() - (difference || 0);
        tInterval = setInterval(updateTime, 1000);
        running = true;
    }
}

function pause() {
    if (running) {
        clearInterval(tInterval);
        difference = new Date().getTime() - startTime;
        running = false;
    }
}

function reset() {
    clearInterval(tInterval);
    running = false;
    difference = 0;
    display.innerHTML = "00:00:00";
    laps.innerHTML = "";
}

function lap() {
    if (running) {
        let li = document.createElement("li");
        li.textContent = display.textContent;
        laps.appendChild(li);
    }
}

function updateTime() {
    updatedTime = new Date().getTime() - startTime;
    let seconds = Math.floor((updatedTime / 1000) % 60);
    let minutes = Math.floor((updatedTime / (1000 * 60)) % 60);
    let hours = Math.floor((updatedTime / (1000 * 60 * 60)) % 24);

    display.innerHTML =
        (hours < 10 ? "0" : "") + hours + ":" +
        (minutes < 10 ? "0" : "") + minutes + ":" +
        (seconds < 10 ? "0" : "") + seconds;
}
