const expressionElement = document.getElementById("expression");
const resultElement = document.getElementById("result");
const buttons = document.querySelectorAll(".btn");

let expression = "";
const operators = ["+", "-", "*", "/", "%"];

function updateDisplay() {
  expressionElement.textContent = expression;
  expressionElement.scrollLeft = expressionElement.scrollWidth;
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;

    if (value === "AC") {
      expression = "";

      updateDisplay();

      resultElement.textContent = 0;
    } else if (value === "DEL") {
      expression = expression.slice(0, -1);

      updateDisplay();

      if (expression === "") {
        resultElement.textContent = "0";
      }
    } else if (value === "=") {
      try {
        const answer = eval(expression);

        resultElement.textContent = answer;

        expression = answer.toString();
        updateDisplay();
      } catch {
        resultElement.textContent = 0;
      }
    } else {
      if (expression === "" && operators.includes(value)) {
        return;
      }

      const lastChar = expression.slice(-1);

      if (operators.includes(value) && operators.includes(lastChar)) {
        return;
      }
      if (value === ".") {
        const parts = expression.split(/[\+\-\*\/%]/);

        const currentNumber = parts[parts.length - 1];

        if (currentNumber.includes(".")) {
          return;
        }
      }
      expression += value;

      updateDisplay();
    }
  });
});
