let guesses = 10;
let number;
let alreadyGuessed = [];
let min = 1;
let max = 100;
let time = 60;
let time2;
let time_remaining;
let req;
let settings = 0;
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
function reset() {
    document.getElementById("settings").style.display = "flex";
    if (validateNum("min") !== false) {
        min = Number(document.getElementById("min").value);
    }
    if (validateNum("max") !== false) {
        max = Number(document.getElementById("max").value);
    }
    if (min === max) {
        max += 1;
    }
    if (validateNum("guess") !== false) {
        guesses = Number(document.getElementById("guess").value);
    }
    if (validateNum("time-amt") !== false) {
        time = Number(document.getElementById("time-amt").value);
    }
    number = Math.floor(Math.random() * (max) + min);
    document.getElementById("main").classList.remove("disable");
    document.getElementById("number-input").value = 0;
    document.getElementById("number").innerHTML = '?';
    document.getElementById("info").innerHTML = 'A number has been chosen between ' + min + ' and ' + max + '.';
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
    clearInterval(time_remaining);
    if (document.getElementById("number-input").value === '' || document.getElementById("number-input").value === null || document.getElementById("number-input").value < min || document.getElementById("number-input").value > max) {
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
    document.getElementById("number").classList.add("hidden");
    document.getElementById("main").classList.add("hidden");
    document.body.classList.add("hidden");
    await wait(0.5);
    let x = document.createElement("span");
    x.innerHTML = document.getElementById("number-input").value.toString();
    x.className = "guess";
    document.getElementById("guesses").appendChild(x);
    document.getElementById("number").innerHTML = document.getElementById("number-input").value;
    document.getElementById("number").classList.remove("hidden");

    if (Number(document.getElementById("number-input").value) === number) {
        document.getElementById("main").classList.add("disable");
        document.getElementById("info").innerHTML = "You won! Press \'Reset\' to try again";
    }
    else if (Number(document.getElementById("number-input").value) < number) {
        document.getElementById("info").innerHTML = 'The winning number is higher than this number.';
        guesses -= 1;
        alreadyGuessed.push(Number(document.getElementById("number-input").value));

    }
    else if (Number(document.getElementById("number-input").value) > number) {
        document.getElementById("info").innerHTML = 'The winning number is lower than this number.';
        guesses -= 1;
        alreadyGuessed.push(Number(document.getElementById("number-input").value));
    }
    if (guesses === 0) {
        document.getElementById("main").classList.add("disable");
        document.getElementById("info").innerHTML = "You lost. Better luck next time! (Press \'Reset\' to try again.)";
    }
    document.getElementById("number").classList.remove("hidden");
    await wait(0.5);
    document.body.classList.remove("hidden");
    await wait(0.3);
    document.getElementById("main").classList.remove("hidden");
    document.getElementById("number-input").value = '';
    document.getElementById("title").innerHTML = guesses + " guesses left";
    time_remaining = setInterval(timeFunct, 1000);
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
        document.getElementById("info").innerHTML = "You lost. Better luck next time! (Press \'Reset\' to try again.)";
    }
}