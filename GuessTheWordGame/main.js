const words = [
  "javascript",
  "hangman",
  "programming",
  "developer",
  "computer",
  "keyboard",
  "function",
  "variable",
  "internet",
  "database",
  "algorithm",
  "software",
  "hardware",
  "project",
  "console",
];

let randomWord = words[random()];
let word = Array.from(randomWord);
console.log(randomWord);
let correctLetters = 0;
renderInputLetters(randomWord.length);
let inputs = document.querySelectorAll("input");
inputs.forEach((input, index) => {
  input.oninput = () => {
    checkLetter(input.value.toLowerCase(), input);
    input.disabled = true;
    focusOnNext(inputs, index);
  };
});

function checkLetter(letter, input) {
  console.log(word);
  orderIndex = parseInt(input.getAttribute("order-index"));
//   console.log(typeof orderIndex);
  console.log(word.length);
  console.log(orderIndex);
  if (word.includes(letter)) {
    if (word[orderIndex] === letter) {
      input.classList.add("correct");
      correctLetters++;
    } else {
      input.classList.add("misplaced");
      correctLetters = 0;
    }
  } else {
    correctLetters = 0;
    input.classList.add("wrong");
  }
  if (correctLetters === word.length && orderIndex === word.length - 1) {
    alert("you won");
  }
}
function focusOnNext(inputs, index) {
  if (index + 1 >= inputs.length) return;
  inputs[index + 1].focus();
}
function renderInputLetters(length) {
  let lettersHolders = document.querySelectorAll(".letters");

  lettersHolders.forEach((Holder) => {
    Holder.innerHTML = "";
    for (i = 0; i < length; i++) {
      let letter = document.createElement("input");
      letter.maxLength = 1;
      letter.classList.add("letter");
      letter.setAttribute("order-index", `${i}`);
      Holder.appendChild(letter);
    }
  });
}
function random() {
  return Math.floor(Math.random() * words.length);
}
