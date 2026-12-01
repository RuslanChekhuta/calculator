// 1. Состояние калькулятора
let firstNumber = "0";
let operator = null;
let secondNumber = null;
let isResultDisplayed = false;

// 2. Элементы интерфейса (DOM)
const display = document.querySelector(".display");
const digitButtons = document.querySelectorAll(".digit");
const operatorButtons = document.querySelectorAll(".operator");
const equalsButton = document.querySelector(".equals");
const clearButton = document.querySelector(".clear");
const decimalButton = document.querySelector(".decimal");
const deleteButton = document.querySelector(".delete");

// 3. Математические операции
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

function operate(operation, num1, num2) {
  switch (operation) {
    case "+":
      return add(num1, num2);
    case "-":
      return subtract(num1, num2);
    case "*":
      return multiply(num1, num2);
    case "/":
      return divide(num1, num2);
  }
}

// 4. Управление интерфейсом
function updateDisplay(currNum) {
  display.textContent = currNum;
}

function updateDecimalButton() {
  if (isResultDisplayed) {
    decimalButton.disabled = false;
    return;
  }

  if (!operator) {
    decimalButton.disabled = firstNumber.includes(".");
  } else if (secondNumber === null) {
    decimalButton.disabled = false;
  } else {
    decimalButton.disabled = secondNumber.includes(".");
  }
}

// 5. Обработчики событий
function appendDigit(event) {
  const digitValue = event.target.dataset.calc;

  if (!operator) {
    if (firstNumber === "0" || isResultDisplayed) {
      firstNumber = digitValue === "." ? "0" : "";
      isResultDisplayed = false;
    }
    if (firstNumber.includes(".") && digitValue === ".") return;

    firstNumber += digitValue;
    updateDisplay(firstNumber);
  } else {
    if (secondNumber === "0" || secondNumber === null) {
      secondNumber = digitValue === "." ? "0" : "";
    }
    if (secondNumber.includes(".") && digitValue === ".") return;

    secondNumber += digitValue;
    updateDisplay(secondNumber);
  }

  updateDecimalButton();
}

function handleOperator(event) {
  const canContinue = handleEquals();
  if (!canContinue) return;

  operator = event.target.dataset.calc;
  isResultDisplayed = false;
  updateDecimalButton();
}

function handleEquals() {
  if (!firstNumber || !operator || !secondNumber) return true;

  if (operator === "/" && Number(secondNumber) === 0) {
    handleClear();
    updateDisplay("Nice try!");
    return false;
  }

  const result = operate(operator, Number(firstNumber), Number(secondNumber));
  const fResult = Math.round(result * 1e6) / 1e6;

  updateDisplay(fResult);
  firstNumber = String(result);
  operator = null;
  secondNumber = null;
  isResultDisplayed = true;
  updateDecimalButton();

  return true;
}

function handleClear() {
  firstNumber = "0";
  operator = null;
  secondNumber = null;
  isResultDisplayed = false;

  updateDisplay("0");
  updateDecimalButton();
}

function handleDelete() {
  if (isResultDisplayed) return;

  if (!operator) {
    firstNumber = firstNumber.slice(0, -1) || "0";

    updateDisplay(firstNumber);
  } else {
    if (secondNumber === null) return;

    secondNumber = secondNumber.slice(0, -1) || "0";
    updateDisplay(secondNumber);
  }
  updateDecimalButton();
}

// 6. Привязка событий к кнопкам
digitButtons.forEach((button) => {
  button.addEventListener("click", appendDigit);
});

operatorButtons.forEach((button) => {
  button.addEventListener("click", handleOperator);
});

equalsButton.addEventListener("click", handleEquals);
clearButton.addEventListener("click", handleClear);

deleteButton.addEventListener("click", handleDelete);
