
// Add value to the screen
function press(value) {
    display.value += value;
}

function clearAll() {
    display.value = "";
}


function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    let expression = display.value;

    if (expression === "") return;

    let numbers = expression.split(/[\+\-\*\/]/).map(Number);
    let operators = expression.replace(/[0-9\.]/g, "").split("");

    let result = numbers[0];

    for (let i = 0; i < operators.length; i++) {
        let op = operators[i];
        let next = numbers[i + 1];

        if (op === "+") result = result + next;
        else if (op === "-") result = result - next;
        else if (op === "*") result = result * next;
        else if (op === "/") result = result / next;
    }

    display.value = result;
}