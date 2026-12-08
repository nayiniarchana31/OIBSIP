// ===== Grab elements =====
const input = document.getElementById("temp-input");
const unitSelect = document.getElementById("unit-select");
const convertBtn = document.getElementById("convert-btn");
const errorBox = document.getElementById("error");
const resultsBox = document.getElementById("results");
const outC = document.getElementById("out-c");
const outF = document.getElementById("out-f");
const outK = document.getElementById("out-k");

// ===== Helpers =====
function showError(message) {
  errorBox.textContent = message;
  resultsBox.hidden = true;
}

function clearError() {
  errorBox.textContent = "";
}

// Convert any unit to Celsius first, then to the others
function toCelsius(value, unit) {
  if (unit === "F") return (value - 32) * 5 / 9;
  if (unit === "K") return value - 273.15;
  return value;
}

// ===== Main conversion =====
function convert() {
  clearError();
  const raw = input.value.trim();

  // 1. Validation: empty or not a number
  if (raw === "" || !isFinite(Number(raw))) {
    showError("Please enter a valid number (for example 25 or -5.5).");
    return;
  }

  const value = Number(raw);
  const celsius = toCelsius(value, unitSelect.value);

  // 2. Edge case: below absolute zero (-273.15 °C)
  if (celsius < -273.15 - 1e-9) {
    showError("That is below absolute zero (-273.15 °C / -459.67 °F / 0 K). Please enter a higher value.");
    return;
  }

  // 3. Calculate all three units
  const fahrenheit = celsius * 9 / 5 + 32;
  const kelvin = celsius + 273.15;

  // 4. Show results with unit labels
  outC.textContent = celsius.toFixed(2) + " °C";
  outF.textContent = fahrenheit.toFixed(2) + " °F";
  outK.textContent = kelvin.toFixed(2) + " K";
  resultsBox.hidden = false;
}

// ===== Events =====
convertBtn.addEventListener("click", convert);
input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") convert();
});