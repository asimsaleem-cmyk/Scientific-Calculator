const inputfield = document.getElementById("input");
const resultfield = document.getElementById("result");

function append(value) {
  input.value += value;
}
function clearAll() {
  inputfield.value = " ";
  resultfield.value = " ";
}
function calculate() {
  let expression = inputfield.value;
  try {
    expression = expression.replace(/\^/g, "**");
    expression = expression.replace(/sqrt\(/g, "Math.sqrt(");
    expression = expression.replace(/sin\(/g, "Math.sin(");
    expression = expression.replace(/cos\(/g, "Math.cos(");
    expression = expression.replace(/tan\(/g, "Math.tan(");
    let result = eval(expression);
    resultfield.value = result;
  } catch (error) {
    resultfield.value = "Error";
  }
}
