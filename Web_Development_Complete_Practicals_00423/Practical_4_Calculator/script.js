// Get values from the input fields and validate them.
function getNumbers() {
    const firstValue = document.getElementById("number1").value;
    const secondValue = document.getElementById("number2").value;

    if (firstValue === "" || secondValue === "") {
        document.getElementById("result").textContent = "Please enter both numbers.";
        return null;
    }

    return {
        a: Number(firstValue),
        b: Number(secondValue)
    };
}

// Separate functions for each arithmetic operation.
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
        return "Cannot divide by zero.";
    }
    return a / b;
}

// Display the result using a DOM method.
function showResult(operation) {
    const numbers = getNumbers();
    if (numbers === null) return;

    const answer = operation(numbers.a, numbers.b);
    document.getElementById("result").textContent = "Result: " + answer;
}

// addEventListener() handles button clicks.
document.getElementById("add").addEventListener("click", () => showResult(add));
document.getElementById("subtract").addEventListener("click", () => showResult(subtract));
document.getElementById("multiply").addEventListener("click", () => showResult(multiply));
document.getElementById("divide").addEventListener("click", () => showResult(divide));
