let guesses = 10;
let number;
let alreadyGuessed = [];
let min = 1;
let max = 100;
let time;
async function wait(time) {
    return new Promise(resolve => {
        setTimeout(resolve, time * 1000);
    })
}
function reset() {
    document.getElementById("main").classList.remove("disable");
    document.getElementById("number-input").value = 0;
    document.getElementById("number").innerHTML = '?';
    document.getElementById("info").innerHTML = 'A number has been chosen between 1 and 100.';
    guesses = 10;
    number = Math.floor(Math.random() * max + min);
    alreadyGuessed = [];
    document.getElementById("guesses").innerHTML = ("");
    document.getElementById("title").innerHTML = (guesses + " guesses left");
}
window.onload = reset();
document.getElementById("number-input");
async function sendNumber() {
    if (document.getElementById("number-input").value === '' || document.getElementById("number-input").value === null || document.getElementById("number-input").value < min || document.getElementById("number-input").value > max) {
        document.getElementById("number-input").value = '';
        document.getElementById("info").innerHTML = "Please enter a number between " + min + ' and ' + max;
        return;
    }
    if (document.getElementById("number-input").value.toString().includes('.')) {
        document.getElementById("info").innerHTML = "Please only enter digits. No decimals are allowed."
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
    if (alreadyGuessed.includes(Number(document.getElementById("number-input").value))) {
        document.getElementById("info").innerHTML = "That number was already guessed, try a different one";
    }
    else if (Number(document.getElementById("number-input").value) === number) {
        document.getElementById("main").classList.add("disable");
        document.getElementById("info").innerHTML = "You won. Press \'Reset\' to try again";
    } else if (guesses === 1) {
        document.getElementById("main").classList.add("disable");
        document.getElementById("info").innerHTML = "You lost. Press \'Reset\' to try again";
    }
    else if (Number(document.getElementById("number-input").value) < number) {
        document.getElementById("info").innerHTML = 'Your guess is too low.';
        guesses -= 1;
        alreadyGuessed.push(Number(document.getElementById("number-input").value));

    }
    else if (Number(document.getElementById("number-input").value) > number) {
        document.getElementById("info").innerHTML = 'Your guess is too high.';
        guesses -= 1;
        alreadyGuessed.push(Number(document.getElementById("number-input").value));
    }
    document.getElementById("number").classList.remove("hidden");
    await wait(0.5);
    document.body.classList.remove("hidden");
    await wait(0.3);
    document.getElementById("main").classList.remove("hidden");
    document.getElementById("number-input").value = '';
    document.getElementById("title").innerHTML = guesses + " guesses left";
}
