const firstValue = document.getElementById("number1");
const secondValue = document.getElementById("number2");

const numberInputs = document.querySelectorAll(".number-input");

const addButton = document.getElementById("add");
const subtractButton = document.getElementById("subtract");
const multiplyButton = document.getElementById("multiply");
const divideButton = document.getElementById("divide");

const resultEl = document.getElementById("result");

console.log("numberInputs:", numberInputs);
// add the eventlisteners
numberInputs.forEach(input => {
    input.addEventListener("keypress", (event) => {
        const expresssion = /^-?\d*\.?\d*$/; 
        if (!expresssion.test(event.key)) {
            event.preventDefault();
        }
    });
});

addButton.addEventListener("click", addValues);
subtractButton.addEventListener("click", subtractValues);
multiplyButton.addEventListener("click", multiplyValues);
divideButton.addEventListener("click", divideValues);

function addValues() {
    const result = parseFloat(firstValue.value) + parseFloat(secondValue.value);
    resultEl.textContent = result;
}

function subtractValues() {
    const result = parseFloat(firstValue.value) - parseFloat(secondValue.value);
    resultEl.textContent = result;
}

function multiplyValues() {
    const result = parseFloat(firstValue.value) * parseFloat(secondValue.value);
    resultEl.textContent = result;
}

function divideValues() {
    const result = parseFloat(firstValue.value) / parseFloat(secondValue.value);
    resultEl.textContent = result;
}