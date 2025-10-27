let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let timer = null;
let running = false;

function startTimer() {
    if (!running) {
        running = true;
        timer = setInterval(updateTime, 10); // Update every 10ms
    }
}

function updateTime() {
    milliseconds += 1;

    if (milliseconds === 100) {
        milliseconds = 0;
        seconds += 1;
    }

    if (seconds === 60) {
        seconds = 0;
        minutes += 1;
    }

    // Display time in 2-digit (mm:ss:ms)
    document.getElementById("display").innerText =
        (minutes < 10 ? "0" + minutes : minutes) + ":" +
        (seconds < 10 ? "0" + seconds : seconds) + ":" +
        (milliseconds < 10 ? "0" + milliseconds : milliseconds);
}

function stopTimer() {
    clearInterval(timer);
    running = false;
}

function resetTimer() {
    clearInterval(timer);
    running = false;
    minutes = 0;
    seconds = 0;
    milliseconds = 0;
    document.getElementById("display").innerText = "00:00:00";
}
