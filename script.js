const number = document.getElementById('number');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');

let count = 0;
let interval = null;
 
function updateDisplay() {
  number.textContent = count;
  number.classList.add('animate');
  setTimeout(() => number.classList.remove('animate'), 150);
}
 
startBtn.addEventListener('click', () => {
  if (interval) return;  
  interval = setInterval(() => {
    count++;
    updateDisplay();
  }, 100); 
});
 
stopBtn.addEventListener('click', () => {
  clearInterval(interval);
  interval = null;
});
 
resetBtn.addEventListener('click', () => {
  clearInterval(interval);
  interval = null;
  count = 0;
  updateDisplay();
});
