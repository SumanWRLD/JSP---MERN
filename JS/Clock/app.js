let clockTimeEle = document.getElementById("clock-time-ele");

setInterval(() => {
    let time = new Date();
    let currTime = time.toLocaleTimeString();
    clockTimeEle.textContent = currTime;
}, 1000);

// StopWatch

let StopWatchEle = document.getElementById("stopWatch-ele");
StopWatchEle.textContent = "00:00:00";

let stpwStartBtn = document.getElementById("stpw-start-btn");
console.log(stpwStartBtn);

let stpwStopBtn = document.getElementById("stpw-stop-btn");
let stpwResetBtn = document.getElementById("stpw-reset-btn");

let sec = 0;
let x = null;
function timerFunction(secs) {
    let min = Math.floor(secs / 60);
    let hr = Math.floor(min / 60);
    let sec = secs % 60;

    min = min % 60;
    sec = sec < 10 ? "0" + sec : sec;
    min = min < 10 ? "0" + min : min;
    hr = hr < 10 ? "0" + hr : hr;
    return `${hr}:${min}:${sec}`;
}

stpwStartBtn.addEventListener("click", function () {
    if (x) return;

    x = setInterval(function () {
        sec++;
        StopWatchEle.textContent = timerFunction(sec);
    }, 1000);
});

stpwStopBtn.addEventListener("click", function () {
    clearInterval(x);
    x = null;
});

stpwResetBtn.addEventListener("click", function () {
    clearInterval(x);
    x = null;
    sec = 0;
    StopWatchEle.textContent = "00:00:00";
});

// timer

let formEle = document.getElementById('form-ele');
let setTimerEle = document.getElementById('set-timer-ele');
let timerEle = document.getElementById('timer-ele');

tmrStartBtn = document.getElementById('tmr-start-btn') ;
tmrStopBtn = document.getElementById('tmr-stop-btn') ;
tmrResetBtn = document.getElementById('tmr-reset-btn') ;
tmrBtns = document.getElementById('tmr-btns')
let timerSec = 0 ;
let y = null ;

formEle.addEventListener('submit', function(e){
    e.preventDefault();

    if(setTimerEle.value === "") return;

    let timerTime = Number(setTimerEle.value); // minutes
    timerSec = timerTime * 60;

    // Convert into hr:min:sec
    let timerHr = Math.floor(timerSec / 3600);
    let timerMin = Math.floor((timerSec % 3600) / 60); // remove full hrs then convert the remainig seconds to mins
    let timerSecs = timerSec % 60;

    // Formatting
    timerHr = timerHr < 10 ? '0' + timerHr : timerHr;
    timerMin = timerMin < 10 ? '0' + timerMin : timerMin;
    timerSecs = timerSecs < 10 ? '0' + timerSecs : timerSecs;

    timerEle.textContent = `${timerHr}:${timerMin}:${timerSecs}`;

    formEle.classList.add('hidden');
    timerEle.classList.remove('hidden');
    tmrBtns.classList.remove('hidden')
});



tmrStartBtn.addEventListener("click", function () {
    if (y) return;

    y = setInterval(function () {
        timerSec--;
        timerEle.textContent = timerFunction(timerSec);
    }, 1000);
});

tmrStopBtn.addEventListener("click", function () {
    clearInterval(y);
    y = null;
});

tmrResetBtn.addEventListener("click", function () {
    clearInterval(y);
    y = null;
    timerEle.classList.add('hidden') ;
    formEle.classList.remove('hidden')
    timerEle.textContent = +setTimerEle.value ;
    tmrBtns.classList.add('hidden') ;
});