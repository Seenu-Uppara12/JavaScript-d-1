const greenlyt = document.getElementById("green");
const orangelyt = document.getElementById("orange");
const redlyt = document.getElementById("red");

function green(){
    greenlyt.classList.add("green"); 
    orangelyt.classList.remove("orange");
    redlyt.classList.remove("red");
}

function orange(){
    orangelyt.classList.add("orange");
    greenlyt.classList.remove("green");
    redlyt.classList.remove("red");
}

function red(){
    redlyt.classList.add("red");
    orangelyt.classList.remove("orange");
    greenlyt.classList.remove("green");
}

let current = 0;
const colors = [green, orange, red];

function cycleColors() {
    colors[current]();
    current = (current + 1) % colors.length;
    setTimeout(cycleColors, 5000); // Call itself after 5 seconds
}

// Start the automatic cycling
cycleColors();

