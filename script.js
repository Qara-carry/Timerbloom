// --------------------- 手机/iPad 常亮 ---------------------
let wakeLock = null;
async function requestWakeLock(){
    try{
        if('wakeLock' in navigator){
            wakeLock = await navigator.wakeLock.request('screen');
        }
    } catch(e){console.log(e);}
}

// --------------------- 模式切换 ---------------------
const timerMode = document.getElementById('timer-mode');
const countdownMode = document.getElementById('countdown-mode');
document.querySelectorAll('.mode').forEach(btn=>{
    btn.addEventListener('click', ()=>{
        document.querySelectorAll('.mode').forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        if(btn.dataset.mode==='timer'){
            timerMode.style.display='block';
            countdownMode.style.display='none';
        } else {
            timerMode.style.display='none';
            countdownMode.style.display='block';
        }
    });
});

// --------------------- 计时模块 ---------------------
let timerSeconds = 0;
let timerInterval = null;
let timerRunning = false;
const timerDisplay = document.getElementById('timer-display');
const timerStartBtn = document.getElementById('timer-start');

function updateTimerDisplay(){
    let h = Math.floor(timerSeconds/3600);
    let m = Math.floor((timerSeconds%3600)/60);
    let s = timerSeconds%60;
    timerDisplay.textContent = `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
}

timerStartBtn.addEventListener('click', ()=>{
    requestWakeLock();
    if(!timerRunning){
        timerRunning = true;
        timerStartBtn.textContent = '⏸ 暂停';
        if(timerInterval) clearInterval(timerInterval);
        timerInterval = setInterval(()=>{
            timerSeconds++;
            updateTimerDisplay();
        },1000);
    } else {
        timerRunning = false;
        timerStartBtn.textContent = '▶ 开始';
        clearInterval(timerInterval);
    }
});

document.getElementById('timer-reset').addEventListener('click', ()=>{
    clearInterval(timerInterval);
    timerSeconds = 0;
    timerRunning = false;
    updateTimerDisplay();
    timerStartBtn.textContent = '▶ 开始';
});

// --------------------- 倒计模块 ---------------------
let countdownSeconds = 1500;
let countdownInterval = null;
let countdownRunning = false;
const countdownDisplay = document.getElementById('countdown-display');
const countdownStartBtn = document.getElementById('countdown-start');

function updateCountdownDisplay(){
    let h = Math.floor(countdownSeconds/3600);
    let m = Math.floor((countdownSeconds%3600)/60);
    let s = countdownSeconds%60;
    countdownDisplay.textContent = `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
    
    if(countdownRunning && countdownSeconds > 0){
        countdownSeconds--;
    } else if(countdownRunning && countdownSeconds <= 0){
        clearInterval(countdownInterval);
        countdownRunning = false;
        countdownStartBtn.textContent = '▶ 开始';
        alert("You are so great 🎉");
    }
}

// 预设按钮
document.querySelectorAll('.preset').forEach(btn=>{
    btn.addEventListener('click', ()=>{
        countdownSeconds = parseInt(btn.dataset.time);
        updateCountdownDisplay();
    });
});

// 自定义时间
document.getElementById('custom-set').addEventListener('click', ()=>{
    const h = parseInt(document.getElementById('custom-hours').value) || 0;
    const m = parseInt(document.getElementById('custom-minutes').value) || 0;
    const s = parseInt(document.getElementById('custom-seconds').value) || 0;
    countdownSeconds = h*3600 + m*60 + s;
    updateCountdownDisplay();
});

// 开始 / 暂停按钮（融合）
countdownStartBtn.addEventListener('click', ()=>{
    requestWakeLock();
    if(!countdownRunning){
        countdownRunning = true;
        countdownStartBtn.textContent = '⏸ 暂停';
        if(countdownInterval) clearInterval(countdownInterval);
        countdownInterval = setInterval(updateCountdownDisplay, 1000);
    } else {
        countdownRunning = false;
        countdownStartBtn.textContent = '▶ 开始';
        clearInterval(countdownInterval);
    }
});

// 重置按钮
document.getElementById('countdown-reset').addEventListener('click', ()=>{
    clearInterval(countdownInterval);
    countdownSeconds = 0;
    countdownRunning = false;
    updateCountdownDisplay();
    countdownStartBtn.textContent = '▶ 开始';
});