
let screen = document.getElementById("screen");
let buttons = document.querySelectorAll("button");


let expression = localStorage.getItem("calc_expression") || "";
let savedResult = localStorage.getItem("calc_result") || null;


if (savedResult) {
    screen.textContent = savedResult;
} else if (expression) {
    screen.textContent = expression;
} else {
    screen.textContent = "0";
}


function updateScreen() {
    screen.textContent = expression || "0";
    localStorage.setItem("calc_expression", expression);
}


function calculate() {
    try {
        let result = eval(expression);
        screen.textContent = result;
        expression = String(result);

        localStorage.setItem("calc_result", result);
        localStorage.setItem("calc_expression", expression);

    } catch {
        screen.textContent = "Error";
        expression = "";
    }
}


buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        let value = btn.getAttribute("data-val");   // FIXED: no whitespace issues

        if (value === "clr") {
            expression = "";
            screen.textContent = "0";
            localStorage.removeItem("calc_expression");
            localStorage.removeItem("calc_result");
            return;
        }

        if (value === "DEL") {
            expression = expression.slice(0, -1);
            updateScreen();
            return;
        }

        if (value === "=") {
            calculate();
            return;
        }

        if (value === "%") {
            expression += "/100";
            updateScreen();
            return;
        }

        expression += value;
        updateScreen();
    });
});


document.addEventListener("keydown", (event) => {
    let key = event.key;

    if ("0123456789+-*/.%".includes(key)) {
        expression += key;
        updateScreen();
        return;
    }

    if (key === "Enter") {
        calculate();
        return;
    }

    if (key === "Backspace") {
        expression = expression.slice(0, -1);
        updateScreen();
        return;
    }

    if (key === "Escape") {
        expression = "";
        screen.textContent = "0";
        localStorage.removeItem("calc_expression");
        localStorage.removeItem("calc_result");
        return;
    }
});
