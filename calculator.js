const display = document.getElementById("display");
    const preview = document.getElementById("preview");

    let justCalculated = false; // flag to track if last action was "="

    function appendNumber(number) {
      if (justCalculated) {
        display.value = ""; // clear old result
        preview.textContent = "";
        justCalculated = false;
      }
      display.value += number;
      preview.textContent = display.value;
    }

    function appendOperator(operator) {
      if (display.value === "") return;

      const lastChar = display.value.slice(-1);
      if ("+-*/%".includes(lastChar)) {
        display.value = display.value.slice(0, -1) + operator; // replace last operator
      } else {
        display.value += operator;
      }
      preview.textContent = display.value;
      justCalculated = false;
    }

    function appendSqrt() {
      if (display.value === "") return;
      display.value = `Math.sqrt(${display.value})`;
      preview.textContent = display.value;
      justCalculated = false;
    }

    function clearDisplay() {
      display.value = "";
      preview.textContent = "";
      justCalculated = false;
    }

    function backspace() {
      display.value = display.value.slice(0, -1);
      preview.textContent = display.value;
      justCalculated = false;
    }

    function calculateResult() {
      try {
        let expression = display.value;

        expression = expression.replace(/÷/g, "/").replace(/×/g, "*");
        expression = expression.replace(/(\d+(\.\d+)?)%/g, "($1/100)");

        const result = eval(expression);
        display.value = result;
        preview.textContent = expression + " = " + result;
        justCalculated = true; // mark that we just calculated
      } catch (e) {
        display.value = "Error";
        preview.textContent = "";
        justCalculated = false;
      }
    }

    // Keyboard support
    document.addEventListener("keydown", function(event) {
      const key = event.key;

      if (!isNaN(key) || key === ".") {
        appendNumber(key);
      } else if ("+-*/%".includes(key)) {
        appendOperator(key);
      } else if (key === "Enter") {
        event.preventDefault();
        calculateResult();
      } else if (key === "Backspace") {
        backspace();
      } else if (key.toLowerCase() === "c") {
        clearDisplay();
      }
    });