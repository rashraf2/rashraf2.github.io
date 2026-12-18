let guesses = 10;
let number;
let alreadyGuessed = [];
let min = 1;
let max = 100;
let time = 60;
let time2;
let time_remaining;
let req;
let settings = 1;
async function wait(time) {
    return new Promise(resolve => {
        setTimeout(resolve, time * 1000);
    })
}
function validateNum(req) {
    if (document.getElementById(req).value === '' || document.getElementById(req).value === null) {
        return false;
    }
    if (document.getElementById(req).value.toString().includes('.')) {
        return false;
    }
}
async function reset() {
    document.getElementById("number-input").value = '';
    clearInterval(time_remaining);
    document.getElementById("settings").style.display = "flex";
    if (validateNum("min") !== false) {
        min = Number(document.getElementById("min").value);
    }
    if (validateNum("max") !== false) {
        max = Number(document.getElementById("max").value);
    }
    if (max - min < guesses | max - min === guesses) {
        max = min + guesses;
    }
    if (validateNum("guess") !== false) {
        guesses = Number(document.getElementById("guess").value);
    }
    if (validateNum("time-amt") !== false) {
        time = Number(document.getElementById("time-amt").value);
    } else {
        time = 60;
    }
    number = Math.floor(Math.random() * (max) + min);
    document.getElementById("main").classList.remove("disable");
    document.getElementById("number-input").value = 0;
    document.getElementById("number").innerHTML = '';
    document.getElementById("info").innerHTML = 'A number has been chosen between <b>' + min + '</b> and <b>' + max + '</b>.';
    settings = 1;
    alreadyGuessed = [];
    document.getElementById("guesses").innerHTML = ("");
    document.getElementById("title").innerHTML = (guesses + " guesses left");
}
window.onload = reset();
async function sendNumber() {
    if (settings === 1) {
        settings = 0;
        timeFunct('yes');
        document.getElementById("settings").style.display = "none";
        time_remaining = setInterval(timeFunct, 1000);
    }
    if (document.getElementById("number-input").value === '' || document.getElementById("number-input").value === null || document.getElementById("number-input").value < min || document.getElementById("number-input").value > max) {
        console.log(document.getElementById("number-input").value);
        console.log(max);
        document.getElementById("number-input").value = '';
        document.getElementById("info").innerHTML = "Please enter a number between " + min + ' and ' + max;
        return;
    }
    if (document.getElementById("number-input").value.toString().includes('.')) {
        document.getElementById("info").innerHTML = "Please only enter digits. No decimals are allowed."
        return;
    }
    if (alreadyGuessed.includes(Number(document.getElementById("number-input").value))) {
        document.getElementById("info").innerHTML = "That number was already guessed, try a different one";
        return;
    }
    let x = document.createElement("span");
    x.innerHTML = document.getElementById("number-input").value.toString();
    x.classList.add("guess");
    document.getElementById("number").innerHTML = document.getElementById("number-input").value;
    document.getElementById("number").classList.remove("hidden");

    if (Number(document.getElementById("number-input").value) === number) {
        document.getElementById("main").classList.add("disable");
        clearInterval(time_remaining);
        document.getElementById("info").innerHTML = "You won! Press \'Reset\' to try again";
    }
    else if (Number(document.getElementById("number-input").value) < number) {
        x.classList.add("low");
        document.getElementById("info").innerHTML = 'The winning number is higher than this number.';
        guesses -= 1;
        alreadyGuessed.push(Number(document.getElementById("number-input").value));

    }
    else if (Number(document.getElementById("number-input").value) > number) {
        x.classList.add("high");
        document.getElementById("info").innerHTML = 'The winning number is lower than this number.';
        guesses -= 1;
        alreadyGuessed.push(Number(document.getElementById("number-input").value));
    }
    if (guesses === 0) {
        document.getElementById("main").classList.add("disable");
        clearInterval(time_remaining);
        document.getElementById("info").innerHTML = "You lost. Better luck next time!" + " The number was " + number + ".";
    }
    document.getElementById("number-input").value = '';
    document.getElementById("guesses").appendChild(x);
    document.getElementById("title").innerHTML = guesses + " guesses left";
}
function timeFunct(ignore) {
    if (time >= 0 || ignore === "yes") {
        time2 = (time - (Math.floor(time / 60) * 60));
        if (time2 < 10) {
            time2 = '0' + time2;
            time = Number(time);
            console.log(time2);
        }
        document.getElementById("time").innerHTML = Math.floor(time / 60) + ':' + time2;
        time -= 1;
    } else {
        clearInterval(time_remaining);
        document.getElementById("main").classList.add("disable");
        time = 100;
        document.getElementById("info").innerHTML = "You ran out of time. Better luck next time!" + " The number was " + number + ".";
    }
}
document.addEventListener("keydown", () => {
    if (event.key === 'Enter') {
        sendNumber();
    }
})
