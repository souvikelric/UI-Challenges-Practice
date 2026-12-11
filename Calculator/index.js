const buttons = document.querySelectorAll(".key");
const display = document.querySelector("#display");

let operatorStack = [];

let arr = Array.from(buttons);

let firstNum = "";
let secondNum = "";
let result = "";
let currOperator = null;

let operators = ["+", "-", "/", "*"];

function calculate() {
  console.log(firstNum, secondNum);
  if (currOperator === "+") {
    result = firstNum + secondNum;
  } else if (currOperator === "-") {
    result = firstNum - secondNum;
  } else if (currOperator === "*") {
    result = firstNum * secondNum;
  } else {
    result = firstNum / secondNum;
  }
  operatorStack.push(result);
  return result;
}

function handleStack(dataset) {
  if (dataset.action === "clear") {
    operatorStack = [];
    display.textContent = "";
    return;
  }
  if (dataset.value && operators.includes(dataset.value)) {
    let digit = "";
    while (operatorStack.length) {
      digit = operatorStack.pop() + digit;
    }
    if (firstNum !== "") {
      secondNum = parseInt(digit);
      firstNum = calculate();
      operatorStack.pop();
      console.log("First Num", firstNum, "Second Num", secondNum);
    } else {
      firstNum = parseInt(digit);
    }
    currOperator = dataset.value;
  } else if (dataset.action === "equals") {
    let digit = "";
    while (operatorStack.length) {
      digit = operatorStack.pop() + digit;
    }
    secondNum = parseInt(digit);
    display.textContent = calculate();
  } else {
    operatorStack.push(dataset.value);
  }
  console.log("Current stack", operatorStack);
  console.log("Current Operator", currOperator);
}

arr.forEach((key) =>
  key.addEventListener("click", (e) => {
    let currDisplay = display.textContent;
    handleStack(e.target.dataset);
    //console.log(currDisplay);
    if (currDisplay == "0") display.textContent = "";
    if (e.target.dataset.value) {
      display.textContent += e.target.dataset.value;
    }
  }),
);
