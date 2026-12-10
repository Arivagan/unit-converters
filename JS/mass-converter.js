
// Get HTML Elements

const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const valueInput = document.getElementById("value");
const result = document.getElementById("result");

const calculateBtn = document.getElementById("calculateBtn");
const clearBtn = document.getElementById("clearBtn");


// Mass Unit Values (in grams)

const units = {
    tonne: 1000000,
    kg: 1000,
    g: 1,
    mg: 0.001
};


// Calculate Button

calculateBtn.addEventListener("click", function () {

    const value = Number(valueInput.value);

    if (valueInput.value.trim() === "" ||
        !Number.isFinite(value) || value < 0) {

        result.textContent = "Please enter a valid value.";
        return;
    }

    const from = fromUnit.value;
    const to = toUnit.value;

    // Convert into grams

    const grams = value * units[from];

    // Convert into target unit

    const convertedValue = grams / units[to];

    // Display result

    result.textContent =
        value + " " + from + " = " +
        convertedValue.toLocaleString("en-US") + " " + to;

});


// Clear Button

clearBtn.addEventListener("click", function () {

    valueInput.value = "";

    fromUnit.selectedIndex = 0;
    toUnit.selectedIndex = 0;

    result.textContent = "Result will appear here";

});
