const totalEl = document.getElementById("total");
const attendedEl = document.getElementById("attended");
const targetEl = document.getElementById("target");
const calcBtn = document.getElementById("calc");
const resetBtn = document.getElementById("reset");
const output = document.getElementById("output");
const curPct = document.getElementById("curPct");
const curText = document.getElementById("curText");

function showError(msg) {
  output.textContent = msg;
  output.classList.add("error");
  curPct.textContent = "--%";
  curText.textContent = "Error";
}

function clearError() {
  output.classList.remove("error");
}

function compute() {
  clearError();
  const t = Number(totalEl.value);
  const a = Number(attendedEl.value);
  const tg = Number(targetEl.value);

  if (!t || !a || tg < 0 || tg > 100 || a > t) {
    showError("Enter valid numbers.");
    return;
  }

  const cur = (100 * a) / t;
  curPct.textContent = cur.toFixed(2) + "%";
  curText.textContent = cur >= tg ? "Target reached ✅" : "Below target";

  const tgFrac = tg / 100;
  let result = `Current: ${cur.toFixed(2)}%\nTarget: ${tg.toFixed(2)}%\n\n`;

  if (cur >= tg) {
    result += "You have already reached or exceeded the target.";
  } else {
    const numerator = tgFrac * t - a;
    const denominator = 1 - tgFrac;
    const n = Math.ceil(numerator / denominator);
    result += `Attend the next ${n} classes to reach ${tg.toFixed(2)}%.\n`;
    result += `After that: ${(100 * (a + n) / (t + n)).toFixed(2)}%`;
  }

  output.textContent = result;
}

calcBtn.addEventListener("click", compute);

resetBtn.addEventListener("click", () => {
  totalEl.value = 0;
  attendedEl.value = 0;
  targetEl.value = 75;
  output.textContent = "Results appear here...";
  curPct.textContent = "--%";
  curText.textContent = "Enter numbers and press Calculate";
  clearError();
});