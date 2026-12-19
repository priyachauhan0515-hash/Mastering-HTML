
const display = document.getElementById("display");

let firstNumber = "";
let secondNumber = "";
let currentOperator = null;
let shouldResetDisplay = false;

// Mathematical functions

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
    if (b === 0) {
        return "Nice try! Cannot divide by zero.";
    }
    return a / b;
}

// Operate function

function operate(operator, a, b) {

    switch (operator) {
        case "+":
            return add(a, b);

        case "-":
            return subtract(a, b);

        case "*":
            return multiply(a, b);

        case "/":
            return divide(a, b);

        default:
            return "Invalid operator";
    }
}

// Update display

function updateDisplay(value) {
    display.value = value;
}

// Handle digit buttons

document.querySelectorAll(".digit").forEach(button => {

    button.addEventListener("click", () => {

        if (shouldResetDisplay) {
            display.value = "";
            shouldResetDisplay = false;
        }

        if (display.value === "0") {
            display.value = button.textContent;
        } else {
            display.value += button.textContent;
        }
    });

});

// Handle decimal button

document.querySelector(".decimal").addEventListener("click", () => {

    if (shouldResetDisplay) {
        display.value = "0";
        shouldResetDisplay = false;
    }

    if (!display.value.includes(".")) {
        display.value += ".";
    }

});

// Calculate result

function calculate() {

    if (currentOperator === null || firstNumber === "") {
        return;
    }

    secondNumber = display.value;

    if (secondNumber === "" || secondNumber === ".") {
        return;
    }

    let a = Number(firstNumber);
    let b = Number(secondNumber);

    let result = operate(currentOperator, a, b);

    if (typeof result === "string") {
        updateDisplay(result);
        firstNumber = "";
        secondNumber = "";
        currentOperator = null;
        shouldResetDisplay = true;
        return;
    }

    // Round long decimal values
    result = Math.round((result + Number.EPSILON) * 100000000) / 100000000;

    updateDisplay(result);

    firstNumber = String(result);
    secondNumber = "";
    currentOperator = null;

    shouldResetDisplay = true;
}

// Handle operator buttons

document.querySelectorAll(".operator").forEach(button => {

    button.addEventListener("click", () => {

        if (display.value === "" || display.value === ".") {
            return;
        }

        // If an operator is already selected,
        // calculate the previous operation first.
        if (currentOperator !== null && !shouldResetDisplay) {
            calculate();
        }

        if (display.value === "Nice try! Cannot divide by zero.") {
            return;
        }

        firstNumber = display.value;
        currentOperator = button.textContent;

        shouldResetDisplay = true;

    });

});

// Equal button

document.querySelector(".equal").addEventListener("click", () => {
    if (currentOperator !== null && !shouldResetDisplay) {
        calculate();
    }
});

// Clear button

document.querySelector(".clear").addEventListener("click", () => {

    firstNumber = "";
    secondNumber = "";
    currentOperator = null;
    shouldResetDisplay = false;

    updateDisplay("0");

});

// Backspace button

document.querySelector(".backspace").addEventListener("click", () => {

    if (shouldResetDisplay) {
        return;
    }

    display.value = display.value.slice(0, -1);

    if (display.value === "" || display.value === "-") {
        display.value = "0";
    }

});

// Keyboard support

document.addEventListener("keydown", event => {

    if (event.key >= "0" && event.key <= "9") {
        document.querySelectorAll(".digit").forEach(button => {
            if (button.textContent === event.key) {
                button.click();
            }
        });
    }

    else if (["+", "-", "*", "/"].includes(event.key)) {
        document.querySelectorAll(".operator").forEach(button => {
            if (button.textContent === event.key) {
                button.click();
            }
        });
    }

    else if (event.key === "Enter" || event.key === "=") {
        document.querySelector(".equal").click();
    }

    else if (event.key === "Escape") {
        document.querySelector(".clear").click();
    }

    else if (event.key === "Backspace") {
        document.querySelector(".backspace").click();
    }

    else if (event.key === ".") {
        document.querySelector(".decimal").click();
    }

});
