// sentences to loop
const texts = [
    " Welcome To My Portfolio Website",
    "I am an Engineering Student",
    " Python Enthusiast",
    "IT Engineer"
];

let textIndex = 0;   // which sentence
let charIndex = 0;   // which letter

const typing = document.getElementById("typing");

function typeText() {

    // type one letter
    typing.innerHTML += texts[textIndex].charAt(charIndex);
    charIndex++;

    // when one sentence finishes
    if (charIndex === texts[textIndex].length) {

        clearInterval(timer);

        // wait 1.5 sec, then erase
        setTimeout(deleteText, 1100);
    }
}

function deleteText() {

    let currentText = typing.innerHTML;

    // remove one letter
    typing.innerHTML = currentText.slice(0, -1);

    if (typing.innerHTML.length > 0) {
        setTimeout(deleteText, 50);
    }
    else {
        // move to next sentence
        textIndex++;

        // if last sentence finished, restart from first
        if (textIndex >= texts.length) {
            textIndex = 0;
        }

        charIndex = 0;

        timer = setInterval(typeText, 100);
    }
}

// start typing
let timer = setInterval(typeText, 100);