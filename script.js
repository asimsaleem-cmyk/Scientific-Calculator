const inputfield = document.getElementById("input");
const resultfield = document.getElementById("result");

function append(value) {
  inputfield.value += value;
}

function clearAll() {
  inputfield.value = inputfield.value.slice(0, -1);
}

function calculate() {
  let expression = inputfield.value;
  try {
    let result = evaluateExpression(expression);
    resultfield.value = result;
  } catch (error) {
    resultfield.value = "Error";
  }
}

function evaluateExpression(expr) {
  expr = expr.replace(/\s+/g, "");

  expr = expr.replace(/sqrt\(/g, "Math.sqrt(");

  expr = expr.replace(/sin\(([^)]+)\)/g, "Math.sin((_degToRad($1)))");
  expr = expr.replace(/cos\(([^)]+)\)/g, "Math.cos((_degToRad($1)))");
  expr = expr.replace(/tan\(([^)]+)\)/g, "Math.tan((_degToRad($1)))");

  expr = expr.replace(/\^/g, "**");

  const fn = new Function(`
    const _degToRad = (deg) => deg * (Math.PI / 180);
    return (${expr});
  `);

  const result = fn();
  return Number(result).toFixed(4);
}
