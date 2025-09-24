const daySelect = document.getElementById("day");
const monthSelect = document.getElementById("month");
const yearSelect = document.getElementById("year");
const resultDiv = document.getElementById("result");
const fioOutput = document.getElementById("fioOutput");

function showResult() {
  const adj = daySelect.value;
  const color = monthSelect.value;
  const animal = yearSelect.value;

  const fakeFIO = `${adj} ${color} ${animal}`;
  resultDiv.innerHTML = fakeFIO;
  fioOutput.value = fakeFIO;
}

daySelect.addEventListener("change", showResult);
monthSelect.addEventListener("change", showResult);
yearSelect.addEventListener("change", showResult);
