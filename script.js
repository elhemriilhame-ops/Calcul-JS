 let numbers = [];
 let operators = [];
let display = document.getElementById("display");

// Add value to the screen
function press(value) {
    display.value += value;
}

function calculate() { 
    let expression = display.value.trim();
    if (expression === "") return;

    // Extract numbers and operators

function extractNumbers(expression) {
    let temp = "";
    let numbers = [];

    for (let i = 0; i < expression.length; i++) {
        let ch = expression[i];

        if (!isNaN(ch) || ch === ".") {
            temp += ch; // build the number
        } else {
            numbers.push(Number(temp));
            temp = "";
        }
    }

    if (temp !== "") numbers.push(Number(temp));

    return numbers;
}

function extractOperators(expression) {
    let operators = [];

    for (let i = 0; i < expression.length; i++) {
        let ch = expression[i];

        if (ch === "+" || ch === "-" || ch === "*" || ch === "/") {
            operators.push(ch);
        }
    }

    return operators;
}




    let numbers = extractNumbers(expression);
    let operators = extractOperators(expression);

    // Handle * and / first (precedence)
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] === "*" || operators[i] === "/") {

            let a = numbers[i];
            let b = numbers[i + 1];
            let result;

            if (operators[i] === "*") result = a * b;
            else result = a / b;

            // Merge
            numbers.splice(i, 2, result);
            operators.splice(i, 1);
            i--; // Go one step back because the size decreased
        }
    }

    // Now handle + and - from left to right
    let result = numbers[0];

    for (let i = 0; i < operators.length; i++) {
        let next = numbers[i + 1];
        let op = operators[i];

        if (op === "+") result += next;
        else result -= next;
    }

    display.value = result;
}




function deleteLast() {
    display.value = display.value.slice(0, -1); }


function clearAll() {
    display.value = "";
}