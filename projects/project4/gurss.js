const submit = document.querySelector('#sub');
const userinput = document.querySelector('#entry');
const guess = document.querySelector('.guesses'); // fixed typo from gusses
const remaining = document.querySelector('.remaining'); // fixed selector
const result = document.querySelector('.result');
let randomnumber = parseInt(Math.random() * 100 + 1); // fixed parseInt
let arr = [];
let numguess = 1;
let play = true;

if (play) {
    submit.addEventListener('click', function (e) {
        e.preventDefault();
        const gues = parseInt(userinput.value);
        validate(gues);
    });
}

function validate(g) {
    if (isNaN(g) || g < 1 || g > 100) {
        alert('Please enter a valid number between 1 and 100');
    } else {
        if (numguess === 11) {
            displayGuess(g);
            displayMessage(`Game Over! The number was ${randomnumber}`);
            endGame();
        } else {
            displayGuess(g);
            checkGuess(g);
        }
    }
}

function checkGuess(g) {
    if (g === randomnumber) {
        displayMessage(`You guessed the right number: ${randomnumber}`);
        endGame();
    } else if (g < randomnumber) {
        displayMessage('Your guess is too low');
    } else {
        displayMessage('Your guess is too high');
    }
}

function displayGuess(g) {
    arr.push(g);
    userinput.value = '';
    guess.innerHTML = arr.join(', ');
    numguess++;
    remaining.innerHTML = `${11 - numguess}`;
}

function displayMessage(message) {
    result.innerHTML = `<h2>${message}</h2>`;
}

function endGame() {
    userinput.value = '';
    userinput.setAttribute('disabled', '');

    const p = document.createElement('p');
    p.classList.add('button');
    p.innerHTML = `<h2 id='newGame'>Start New Game</h2>`;
    result.appendChild(p);

    newGame();
}

function newGame() {
    const newgamebutton = document.querySelector('#newGame');
    newgamebutton.addEventListener('click', function () {
        randomnumber = parseInt(Math.random() * 100 + 1);
        arr = [];
        numguess = 1;
        guess.innerHTML = '';
        remaining.innerHTML = `${11 - numguess}`;
        userinput.removeAttribute('disabled');
        result.innerHTML = '';
        play = true;
    });
}
