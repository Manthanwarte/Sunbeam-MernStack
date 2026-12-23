
let count = 0;

// Display counter value
function updateDisplay() {

    let display = document.getElementById("count");

    display.innerText = count;

    // Change color according to value
    if (count > 0) {
        display.style.color = "green";
    }
    else if (count < 0) {
        display.style.color = "red";
    }
    else {
        display.style.color = "black";
    }
}

// Increment function
function increment() {
    count++;
    updateDisplay();
}

// Decrement function
function decrement() {
    count--;
    updateDisplay();
}

// Reset function
function reset() {
    count = 0;
    updateDisplay();
}