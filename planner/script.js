
let tasks = 0;
let points;
let theme;
let theme2;
let theme3;
let selection;
let targetElement;
let identifier;
let changedValue;
let counter = 1;
let setup_screen = 0;
let username;
let checkboxes;
let setup_interfaces = document.querySelectorAll('.setup-sect');
let pages = 0;
let grids = document.querySelectorAll('.grid');
let checkedSubjects = [0, 0, 0, 0, 0, 0];
let parsedSubjects = [];
let currentDay = new Date();
currentDay = currentDay.getDate();
const strArray = ['Hello', 'Nice day to do homework', 'Good day', 'You\'re back', 'Time to study', 'Make sure you have your planner', 'Great to see you again', 'Welcome back'];
window.onload = async function () {
    let errors = 0;
    try {
        await userFunct();
        updateCounters();
    } catch (error) {
        errors += 1;
        alert('error', 'Can\'t fetch user info.');
    }
    try {
        await themeFunct();
        updateCounters();
    } catch (error) {
        errors += 1;
        alert('warning', 'No valid theme found.');
    }
    try {
        await setupCheck();
        updateCounters();
    } catch (error) {
        errors += 1;
        alert('warning', 'Can\'t verify setup has been complete. Fallback will be activated.');
    }
    try {
        await checkboxFunct();
        await loadSubjects();
        updateCounters();
    } catch (error) {
        alert('error', 'Cannot load data for subjects.');
        errors += 1;
    }
    try {
        await loadSettings();
        updateCounters();
    } catch (error) {
        errors += 1;
        alert('error', 'Cannot load user settings.');
    }
    if (errors === 0) {
        alert('success', 'Loading has finished!');
    } else {
        alert('warning', 'Loading has finished with ' + errors + ' errors!');
    }
    await wait(1000);
    finishedLoading();
}
function alert(type, info, duration) {
    let alert = document.createElement("div");
    alert.classList.add(type);
    alert.classList.add("alert");
    alert.innerHTML = info;
    document.getElementById("alert-cont").appendChild(alert);
    if (duration > 0) {
        setTimeout(() => alert.remove(), duration + 500);
        setTimeout(() => alert.classList.add("disappear"), duration);
    } else {
        setTimeout(() => alert.remove(), 1500);
        setTimeout(() => alert.classList.add("disappear"), 1000);
    }
}
function togglePopup(param1, param2, disabled) {
    if (param1 === 'body') {
        document.body.classList.toggle(param2);
    }
    document.getElementById(param1).classList.toggle(param2);
}
async function wait(ms) {
    await new Promise(waited => setTimeout(waited, ms));
    return;
    // www.geeksforgeeks.org/javascript/how-to-wait-n-seconds-in-javascript/
}
async function updateCounters(okay) {
    if (okay === 'no') {
        document.querySelectorAll(".status")[tasks].classList.add('complete');
    } else {
        document.querySelectorAll(".status")[tasks].classList.add('complete');
    }
    tasks += 1;
}
function finishedLoading() {

    document.getElementById("loading-screen").classList.add("hidden");
    document.body.classList.remove('loading');
    scrollGrids();
}
async function setup(action) {
    if (action === 'next') {
        if (setup_interfaces[setup_screen].querySelectorAll("input").length > 0) {
            for (i = 0; i < setup_interfaces[setup_screen].querySelectorAll("input").length; i++) {
                if (setup_interfaces[setup_screen].querySelectorAll("input")[i].value === '') {
                    alert('warning', 'One or more input fields is empty. Fill all fields and try again.')
                    return;
                }
            }
        }
        if (setup_screen <= setup_interfaces.length - 2) {
            setup_interfaces[setup_screen].classList.remove('active');
            setup_screen += 1;
            document.getElementById("prev-button").style.display = 'block';
            await wait(500);
            setup_interfaces[setup_screen].classList.add('active');
        }
        if (setup_screen >= setup_interfaces.length - 1) {
            document.getElementById("next-button").style.display = 'none';
        }
    }

    if (action === 'back') {
        if (setup_screen >= 1 && setup_screen <= setup_interfaces.length) {
            setup_interfaces[setup_screen].classList.remove('active');
            setup_screen -= 1;
            await wait(300);
            setup_interfaces[setup_screen].classList.add('active');
            document.getElementById("prev-button").style.display = 'block';
            document.getElementById("next-button").style.display = 'block';
        }
        if (setup_screen < 1) {
            document.getElementById("prev-button").style.display = 'none';
        }
    }
    if (action === 'done') {
        localStorage.setItem('username', document.getElementById("username-input").value || 'Guest');
        if (pass(localStorage.getItem('points')) !== true) {
            localStorage.setItem('points', 0);
        } else {
        }
        if (pass(localStorage.getItem('checkboxes')) !== true) {
            localStorage.setItem('checkboxes', 0);
        }
        if (pass(localStorage.getItem('pages')) !== true) {
            localStorage.setItem('pages', 0);
        }
        localStorage.setItem('setup', '1');
        document.getElementById('setup').classList.remove('active');
        userFunct();
    }
}
async function setupCheck() {
    if (localStorage.getItem('setup') !== '1') {
        document.getElementById('setup').classList.add("active");
    }

}
async function initializeData() {
    if (pass(localStorage.getItem('pages')) === true) {

        pages = Number(localStorage.getItem('pages')) + 1;
    } else {
        pages = 1;
    }
    localStorage.setItem('pages', pages);
    if (pass(localStorage.getItem('checkboxes')) === true) {

        checkboxes = Number(localStorage.getItem('checkboxes'));
    } else {
        checkboxes = 0;
    }
    if (pass(localStorage.getItem('username')) === true) {
        username = (localStorage.getItem('username'));
    } else {
        username = 'Guest';
    }
    if (pass(localStorage.getItem('points')) === true) {
        points = Number(localStorage.getItem("points"));
    } else {
        points = 0;
    }
    if (pass(localStorage.getItem('checkedSubjects')) === true) {
        if (pass(localStorage.getItem('date')) !== true || currentDay !== Number(localStorage.getItem('date'))) {
            localStorage.setItem('checkedSubjects', '');
            localStorage.setItem('date', currentDay);
            return;
        }
        try {
            parsedSubjects = JSON.parse(localStorage.getItem("checkedSubjects"));
        }
        catch (error) {

            console.log(localStorage.getItem("checkedSubjects"));
            parsedSubjects = [];
            return false;
        }
        for (i = 0; i < parsedSubjects.length; i++) {
            if (parsedSubjects[i] === 1) {
                document.querySelectorAll('.subject-marker')[i].click();
            }
            if (parsedSubjects[i] === 2) {
                document.querySelectorAll('.subject-marker')[i].style.pointerEvents = 'none';
                document.querySelectorAll('.subject-marker')[i].style.opacity = '0.5';
            }
        }
    }
}
async function checkboxFunct() {
    for (let m = 0; m < document.querySelectorAll(".subject-marker").length; m++) {
        document.querySelectorAll('.subject-marker')[m].addEventListener('change', () => {
            checkboxes += 1;
            document.getElementById('checkboxes').innerHTML = checkboxes;
            localStorage.setItem("checkboxes", checkboxes);
            localStorage.setItem('pages', pages);
            if (document.querySelectorAll('.subject-marker')[m].checked) {
                points += 1;
                updateSubjects('add', m);
            } else {
                points -= 1;
                updateSubjects('rem', m);
            }
            localStorage.setItem('points', points);
            document.getElementById('points').innerHTML = points + ' points | Level ' + Math.floor(points / 6);
            document.getElementById('user-progress').style.width = ((points / 6) - Math.floor(points / 6)) * 100 + '%';
        })
    }

}
function updateSubjects(param1, param2) {
    if (param1 === 'add') {
        checkedSubjects[param2] = 1;
    } else {
        checkedSubjects[param2] = 0;
    }
    parsedSubjects = JSON.stringify(checkedSubjects);
    localStorage.setItem('checkedSubjects', parsedSubjects);
}
function pass(item) {
    if (item !== null && item !== 'undefined' && item !== false) {
        return true;
    }
}
async function themeFunct() {
    // Adding functionality and styles to theme buttons
    for (let t = 0; t < document.querySelectorAll(".theme-btn").length; t++) {
        document.querySelectorAll('.theme-btn')[t].addEventListener('click', function () {
            useTheme(t);
        })
        document.querySelectorAll('.button-color')[t].style.backgroundColor = document.querySelectorAll('.theme-btn')[t].getAttribute('bg');
    }
    if (pass(localStorage.getItem('theme')) == true) {
        if (document.getElementById("selected-btn")) {
            document.getElementById("selected-btn").removeAttribute('id');
        }
        document.querySelectorAll('.theme-btn')[Number(localStorage.getItem('theme'))].click();
    }

}
async function userFunct() {
    await initializeData();
    document.getElementById("checkboxes").innerHTML = checkboxes;
    document.getElementById('pages').innerHTML = pages;
    document.getElementById('points').innerHTML = points + ' points | Level ' + Math.floor(points / 6);
    document.getElementById('user-progress').style.width = ((points / 6) - Math.floor(points / 6)) * 100 + '%';
    document.getElementById('username').innerHTML = username;

    let greeting = Math.floor(Math.random() * strArray.length + 0);
    document.getElementById('load-desc').innerHTML = strArray[greeting] + ', ' + (localStorage.getItem('username') || 'Guest') + '!';
}
function useTheme(selection) {

    theme = document.querySelectorAll('.theme-btn')[selection].getAttribute('bg');
    theme = theme.replace('(', '');
    theme = theme.replace(')', '');
    theme = theme.replace('hsl', '');
    theme = theme.split(',');
    theme2 = theme[2].replace('%', '');
    theme3 = Number(theme2) - 5;
    if (theme3 < 0) {
        theme3 = 0;
    }
    if (theme3 >= 100) {
        theme3 = 100;
    }
    document.documentElement.style.setProperty('--b1', 'hsl(' + theme[0] + ',' + theme[1] + ',' + theme2 + '%' + ')');
    document.documentElement.style.setProperty('--b2', 'hsl(' + theme[0] + ',' + theme[1] + ',' + theme3 + '%' + ')');
    document.documentElement.style.setProperty('--b3', 'hsl(' + theme[0] + ',' + theme[1] + ',' + (theme3 - 3) + '%' + ')');
    document.documentElement.style.setProperty('--b4', 'hsla(' + theme[0] + ',' + theme[1] + ',' + theme2 + '%' + ',' + '0.85' + ')');
    if (document.getElementById("selected-btn")) {
        document.getElementById("selected-btn").removeAttribute('id');
    }
    document.querySelectorAll(".theme-btn")[selection].id = ('selected-btn');
    if (document.querySelectorAll('.theme-btn')[selection].getAttribute('color') === 'dark') {
        document.documentElement.style.setProperty('--c1', 'black');
        console.log('dark');
        document.documentElement.style.setProperty('--c2', 'white');
        document.getElementById('logo').setAttribute('src', 'logo_black2.png');
        document.getElementById('load-img').setAttribute('src', 'logo_black2.png');
    } else {
        document.documentElement.style.setProperty('--c1', 'white');
        document.documentElement.style.setProperty('--c2', 'black');
        document.getElementById('logo').setAttribute('src', 'logo_white2.png');
        document.getElementById('load-img').setAttribute('src', 'logo_white2.png');
    }
    localStorage.setItem('theme', selection);
}
function toggleValues(identifier, targetElement, changedValue) {
    changedValue = changedValue.split(':');
    if (identifier === 'body') {
        if (!event.target.checked) {
            document.body.style.removeProperty(changedValue[0]);
        } else {
            document.body.style[changedValue[0]] = changedValue[1];
        }
    } else if (identifier === 'class') {
        if (!event.target.checked) {
            for (i = 0; i < document.querySelectorAll('.' + targetElement).length; i++) {
                document.querySelectorAll('.' + targetElement)[i].style.removeProperty(changedValue[0]);
            }
        } else {

            for (i = 0; i < document.querySelectorAll('.' + targetElement).length; i++) {


                document.querySelectorAll('.' + targetElement)[i].style[changedValue[0]] = changedValue[1];

            }
        }
    } else if (identifier === 'id') {
        if (!event.target.checked) {
            document.getElementById(targetElement).style.removeProperty(changedValue[0]);
        }
        else {
            console.log(changedValue);
            document.getElementById(targetElement).style[changedValue[0]] = changedValue[1];
        }
    }
}
async function scrollGrids() {
    grids[counter].classList.add('inactive');
    await wait(300);
    if (counter === (grids.length - 1)) {
        counter = 0;
        grids[0].classList.remove('inactive');
    } else {
        counter += 1; grids[counter].classList.remove('inactive');
    }
    scrollTime = setTimeout(scrollGrids, 20000);
}
function removeStorage(name) {
    localStorage.removeItem(name);
    alert('success', 'Removed \'' + name + '\'');
}
function feedbackLink() {
    let fullLink = "https://docs.google.com/forms/d/e/1FAIpQLScq-h3NGTolFl5qq2NEcNcFDhR_WuW4CI4Y6C3UhDdh5oyBCQ/viewform?usp=pp_url&entry.846208872=" + document.getElementById("feedback_name").value + '&entry.1481142380=' + document.getElementById("feedback_email").value;
    console.log(fullLink);
    window.open(fullLink);
}
function syncSettings() {
    let settingsArray = new Array;
    for (let i = 0; i < document.getElementById("settings").querySelectorAll(".setting-toggle").length; i++) {
        if (document.getElementById("settings").querySelectorAll(".setting-toggle")[i].checked) {
            settingsArray.push(1)
        } else {
            settingsArray.push(0);
        }
    }
    localStorage.setItem("settingsArray", JSON.stringify(settingsArray));
}
function loadSettings() {
    if (pass(localStorage.getItem('settingsArray')) == true) {
        let savedSettings = JSON.parse(localStorage.getItem("settingsArray"));
        console.log(savedSettings);
        for (let i = 0; i < savedSettings.length; i++) {
            if (savedSettings[i] === 1) {
                document.getElementById("settings").querySelectorAll(".setting-toggle")[i].click();
            }
        }
    }
}

function syncSubjects() {
    let subjectArray = new Array;
    for (let i = 0; i < document.getElementById("grid-cont").querySelectorAll(".subject-desc").length; i++) {
            subjectArray.push(document.getElementById("grid-cont").querySelectorAll(".subject-desc")[i].innerHTML);
        }
    localStorage.setItem("subjects", JSON.stringify(subjectArray));
}
function loadSubjects() {
    if (pass(localStorage.getItem('subjects')) == true) {
        let savedSubjects = JSON.parse(localStorage.getItem("subjects"));
        for (let i = 0; i < savedSubjects.length; i++) {
            document.getElementById("grid-cont").querySelectorAll(".subject-desc")[i].innerHTML = savedSubjects[i];
        }
    }
}
