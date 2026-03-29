// CLOCK
function updateClock(){
  const now = new Date();
  let h = now.getHours(), m = now.getMinutes(), s = now.getSeconds();
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12  = h % 12 || 12;

  document.getElementById('clockTime').textContent =
    String(h12).padStart(2,'0') + ':' + String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
  document.getElementById('clockAmpm').textContent = ampm;

  const days   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  document.getElementById('clockDate').textContent =
    days[now.getDay()] + ', ' + months[now.getMonth()] + ' ' + now.getDate();
}
setInterval(updateClock, 1000);
updateClock();

// CALCULATOR
let calcState = { current: '0', expr: '', op: null, prev: null, fresh: false };

function updateCalcDisplay(){
  document.getElementById('calcResult').textContent = calcState.current;
  document.getElementById('calcExpr').textContent   = calcState.expr;
}

function calcNum(n){
  if(calcState.fresh){ calcState.current = n; calcState.fresh = false; }
  else calcState.current = calcState.current === '0' ? n : calcState.current + n;
  updateCalcDisplay();
}

function calcDot(){
  if(calcState.fresh){ calcState.current = '0.'; calcState.fresh = false; }
  else if(!calcState.current.includes('.')) calcState.current += '.';
  updateCalcDisplay();
}

function calcOp(op){
  const symbols = {'+':'+','−':'−','*':'×','/':'÷'};
  calcState.prev = parseFloat(calcState.current);
  calcState.op   = op;
  calcState.expr = calcState.current + ' ' + (symbols[op]||op);
  calcState.fresh = true;
  updateCalcDisplay();
}

function calcEval(){
  if(!calcState.op || calcState.prev === null) return;
  const b = parseFloat(calcState.current);
  let res;
  switch(calcState.op){
    case '+': res = calcState.prev + b; break;
    case '-': res = calcState.prev - b; break;
    case '*': res = calcState.prev * b; break;
    case '/': res = b !== 0 ? calcState.prev / b : 'Error'; break;
  }
  calcState.expr   = calcState.expr + ' ' + calcState.current + ' =';
  calcState.current = String(typeof res==='number' ? parseFloat(res.toFixed(10)) : res);
  calcState.op = null; calcState.prev = null; calcState.fresh = true;
  updateCalcDisplay();
}

function calcClear(){ calcState = {current:'0',expr:'',op:null,prev:null,fresh:false}; updateCalcDisplay(); }
function calcSign(){ if(calcState.current!=='0') calcState.current = String(-parseFloat(calcState.current)); updateCalcDisplay(); }
function calcPercent(){ calcState.current = String(parseFloat(calcState.current)/100); updateCalcDisplay(); }

// STOPWATCH
let swRunning = false, swStart = 0, swElapsed = 0, swInterval = null, swLaps = [];

function swTick(){
  const total = swElapsed + (Date.now() - swStart);
  const ms   = Math.floor((total % 1000) / 10);
  const secs = Math.floor(total / 1000) % 60;
  const mins = Math.floor(total / 60000);
  document.getElementById('swDisplay').textContent =
    String(mins).padStart(2,'0') + ':' + String(secs).padStart(2,'0');
  document.getElementById('swMs').textContent = String(ms).padStart(2,'0');
}

function swToggle(){
  const btn = document.getElementById('sw-start');
  if(!swRunning){
    swStart   = Date.now();
    swInterval = setInterval(swTick, 30);
    swRunning = true;
    btn.textContent = 'Stop';
    btn.style.background = '#ff5f5f';
    btn.style.color = '#fff';
  } else {
    swElapsed += Date.now() - swStart;
    clearInterval(swInterval);
    swRunning = false;
    btn.textContent = 'Start';
    btn.style.background = 'var(--accent3)';
    btn.style.color = '#081a0d';
  }
}

function swLap(){
  if(!swRunning) return;
  const total = swElapsed + (Date.now() - swStart);
  const ms   = Math.floor((total % 1000) / 10);
  const secs = Math.floor(total / 1000) % 60;
  const mins = Math.floor(total / 60000);
  const time = String(mins).padStart(2,'0') + ':' + String(secs).padStart(2,'0') + '.' + String(ms).padStart(2,'0');
  swLaps.unshift({n: swLaps.length+1, time});
  renderLaps();
}

function swReset(){
  clearInterval(swInterval);
  swRunning = false; swElapsed = 0; swLaps = [];
  document.getElementById('swDisplay').textContent = '00:00';
  document.getElementById('swMs').textContent = '00';
  document.getElementById('lapList').innerHTML = '';
  const btn = document.getElementById('sw-start');
  btn.textContent = 'Start'; btn.style.background='var(--accent3)'; btn.style.color='#081a0d';
}

function renderLaps(){
  const list = document.getElementById('lapList');
  list.innerHTML = swLaps.map(l =>
    `<div class="lap-item"><span>Lap ${l.n}</span><span>${l.time}</span></div>`
  ).join('');}