let Display = document.getElementById("display")
let session = document.getElementById("session")
let timeLeft = 300
let isRunning = false
let isWorkSession = true
let timerId = null;
let countdown;

function updDisplay(){
    const min = Math.floor(timeLeft/60)
    const sec = timeLeft%60
    Display.innerText = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

updDisplay()



function startTimer(){

    if(isRunning) return;
    isRunning = true

    timerId = setInterval(() => {
        timeLeft--
        updDisplay()
    
        if (timeLeft === 0) {
          clearInterval(timerId);
          isRunning = false;
          switchSession();
        }
    }, 1000);

}

function pauseTimer(){
    clearInterval(timerId)

    isRunning = false;
}

function resetTimer() {
    clearInterval(timerId);
    isRunning = false;

    isWorkSession = true;
    timeLeft = 1500;

    session.innerText = "Work Session"
    updDisplay()
}

function switchSession() {
  if (isWorkSession) {
    isWorkSession = false;
    timeLeft = 300; // 5 min break
    sessionEl.innerText = "Break Session";
  } else {
    isWorkSession = true;
    timeLeft = 1500;
    sessionEl.innerText = "Work Session";
  }

  updateDisplay();
  startTimer();
}

updateDisplay();