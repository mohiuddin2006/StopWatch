window.onload = function () {
  let minutes = 0;
  let seconds = 0;
  let tens = 0;

  let appendMinutes = document.querySelector('#minutes');
  let appendSeconds = document.querySelector('#seconds');
  let appendTens = document.querySelector('#tens');

  let startBtn = document.querySelector('#start');
  let stopBtn = document.querySelector('#stop');
  let resetBtn = document.querySelector('#reset');

  let Interval;
  let isRunning = false;

  const startTimer = () => {
    tens++;

    if (tens <= 9) {
      appendTens.innerHTML = "0" + tens;
    } else {
      appendTens.innerHTML = tens;
    }

    if (tens > 99) {
      seconds++;
      tens = 0;
      appendTens.innerHTML = "00";

      if (seconds <= 9) {
        appendSeconds.innerHTML = "0" + seconds;
      } else {
        appendSeconds.innerHTML = seconds;
      }
    }

    if (seconds > 59) {
      minutes++;
      seconds = 0;

      appendSeconds.innerHTML = "00";

      if (minutes <= 9) {
        appendMinutes.innerHTML = "0" + minutes;
      } else {
        appendMinutes.innerHTML = minutes;
      }
    }
  };

  function startWatch() {
    if (!isRunning) {
      Interval = setInterval(startTimer, 10);
      isRunning = true;
    }
  }

  function stopWatch() {
    clearInterval(Interval);
    isRunning = false;
  }

  function resetWatch() {
    clearInterval(Interval);
    isRunning = false;

    minutes = 0;
    seconds = 0;
    tens = 0;

    appendMinutes.innerHTML = "00";
    appendSeconds.innerHTML = "00";
    appendTens.innerHTML = "00";
  }

  // Button Controls
  startBtn.onclick = startWatch;
  stopBtn.onclick = stopWatch;
  resetBtn.onclick = resetWatch;

  // Keyboard Controls
  document.addEventListener("keydown", function (event) {

    // Prevent page from scrolling when Space is pressed
    if (event.code === "Space") {
      event.preventDefault();

      if (isRunning) {
        stopWatch();
      } else {
        startWatch();
      }
    }

    // Press R to Reset
    if (event.key === "r" || event.key === "R") {
      resetWatch();
    }
  });
};