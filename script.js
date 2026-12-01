// 1. Состояние калькулятора
const MAX_DISPLAY_LENGTH = 36;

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
  const text = String(currNum);
  const length = text.length;

  if (length <= 11) {
    display.style.fontSize = "40px";
  } else if (length <= 16) {
    display.style.fontSize = "30px";
  } else {
    display.style.fontSize = "22px";
  }

  display.textContent = text;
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
  if (event.target.blur) event.target.blur();

  if (!operator) {
    if (firstNumber === "0" || isResultDisplayed) {
      firstNumber = digitValue === "." ? "0" : "";
      isResultDisplayed = false;
    }
    if (firstNumber.includes(".") && digitValue === ".") return;
    if (firstNumber.length >= MAX_DISPLAY_LENGTH) return;

    firstNumber += digitValue;
    updateDisplay(firstNumber);
  } else {
    if (secondNumber === "0" || secondNumber === null) {
      secondNumber = digitValue === "." ? "0" : "";
    }
    if (secondNumber.includes(".") && digitValue === ".") return;
    if (secondNumber.length >= MAX_DISPLAY_LENGTH) return;

    secondNumber += digitValue;
    updateDisplay(secondNumber);
  }

  updateDecimalButton();
}

function handleOperator(event) {
  if (event.target.blur) event.target.blur();
  const canContinue = handleEquals();
  if (!canContinue) return;

  operator = event.target.dataset.calc;
  isResultDisplayed = false;
  updateDecimalButton();
}

function handleEquals(event) {
  if (event && event.target && event.target.blur) event.target.blur();
  if (!firstNumber || !operator || !secondNumber) return true;

  if (operator === "/" && Number(secondNumber) === 0) {
    handleClear();
    updateDisplay("Nice try!");
    return false;
  }

  const result = operate(operator, Number(firstNumber), Number(secondNumber));
  const formattedResult = Math.round(result * 1e6) / 1e6;

  updateDisplay(formattedResult);
  firstNumber = String(result);
  operator = null;
  secondNumber = null;
  isResultDisplayed = true;
  updateDecimalButton();

  return true;
}

function handleClear(event) {
  if (event && event.target && event.target.blur) event.target.blur();
  firstNumber = "0";
  operator = null;
  secondNumber = null;
  isResultDisplayed = false;

  updateDisplay("0");
  updateDecimalButton();
}

function handleDelete(event) {
  if (event && event.target && event.target.blur) event.target.blur();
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

function handleKeyboard(event) {
  if (event.ctrlKey || event.altKey || event.metaKey) return;

  const key = event.key;

  if ((key >= "0" && key <= "9") || key === ".") {
    if (key === "." && decimalButton.disabled) return;
    const btn = document.querySelector(`.digit[data-calc="${key}"]`);
    if (btn) btn.click();
  } else if (key === "+" || key === "-" || key === "*" || key === "/") {
    if (key === "/") event.preventDefault();
    const btn = document.querySelector(`.operator[data-calc="${key}"]`);
    if (btn) btn.click();
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    equalsButton.click();
  } else if (key === "Backspace") {
    handleDelete();
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    handleClear();
  }
}

// 6. Привязка событий к кнопкам и клавиатуре
digitButtons.forEach((button) => {
  button.addEventListener("click", appendDigit);
});

operatorButtons.forEach((button) => {
  button.addEventListener("click", handleOperator);
});

equalsButton.addEventListener("click", handleEquals);
clearButton.addEventListener("click", handleClear);
deleteButton.addEventListener("click", handleDelete);
document.addEventListener("keydown", handleKeyboard);
