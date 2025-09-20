// Typing effect

const roles = ["Student Portfolio",];

let idx = 0, char = 0;

const typedText = document.getElementById("typed- text");

function typeRole() {

if (char < roles [idx].length) {

typedText.textContent += roles [idx].charAt(char++);

setTimeout(typeRole, 100);

} else{

}

}

setTimeout(eraseRole, 1500);