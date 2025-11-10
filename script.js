let input = document.getElementById("display");
let historyBox = document.getElementById("history");
let string = "";
let history = [];

function toRadians(deg) {
  return deg * (Math.PI / 180);
}

function roundTo(num, precision) {
  return Math.round(num * Math.pow(10, precision)) / Math.pow(10, precision);
}

function updateHistory() {
  historyBox.value = history.join("\n");
}

function clearHistory() {
  history = [];
  updateHistory();
}

function evaluateExpression(expr) {
  try {
    expr = expr
      .replace(/π/g, Math.PI)
      .replace(/e/g, Math.E)
      .replace(/sin\(([^()]+)\)/g, (_, val) => roundTo(Math.sin(toRadians(eval(val))), 8))
      .replace(/cos\(([^()]+)\)/g, (_, val) => roundTo(Math.cos(toRadians(eval(val))), 8))
      .replace(/tan\(([^()]+)\)/g, (_, val) => roundTo(Math.tan(toRadians(eval(val))), 8))
      .replace(/log\(([^()]+)\)/g, (_, val) => roundTo(Math.log10(eval(val)), 8))
      .replace(/ln\(([^()]+)\)/g, (_, val) => roundTo(Math.log(eval(val)), 8))
      .replace(/√\(([^()]+)\)/g, (_, val) => roundTo(Math.sqrt(eval(val)), 8))
      .replace(/([0-9.]+)\^2/g, (_, val) => roundTo(Math.pow(eval(val), 2), 8))
      .replace(/([0-9.]+)\^([0-9.]+)/g, (_, base, exp) => roundTo(Math.pow(eval(base), eval(exp)), 8))
      .replace(/%/g, "/100");

    return eval(expr);
  } catch (e) {
    return "Error";
  }
}

function handleInput(val) {
  if (val === "AC") {
    string = "";
    input.value = "";
  } else if (val === "DEL") {
    string = string.slice(0, -1);
    input.value = string;
  } else if (val === "=") {
    const result = evaluateExpression(string);
    input.value = result;
    if (result !== "Error") {
      history.push(string + " = " + result);
      updateHistory();
      string = result.toString();
    } else {
      string = "";
    }
  } else if (val === "()") {
    const open = (string.match(/\(/g) || []).length;
    const close = (string.match(/\)/g) || []).length;
    string += open > close ? ")" : "(";
    input.value = string;
  } else if (val === ".") {
    const lastNum = string.split(/[\+\-\*\/\(\)]/).pop();
    if (!lastNum.includes(".")) {
      string += val;
      input.value = string;
    }
  } else {
    string += val;
    input.value = string;
  }
}

document.querySelectorAll(".button").forEach(button => {
  button.addEventListener("click", () => handleInput(button.innerText));
});

document.addEventListener("keydown", (e) => {
  const allowedKeys = "0123456789+-*/().^%";
  if (allowedKeys.includes(e.key)) {
    handleInput(e.key);
  } else if (e.key === "Enter") {
    handleInput("=");
  } else if (e.key === "Backspace") {
    handleInput("DEL");
  } else if (e.key === "Escape") {
    handleInput("AC");
  } else if (e.key === ".") {
    handleInput(".");
  }
});
