const rules = document.querySelector(".rules");
const rulesBtn = document.querySelector(".rulesBtn");
const closeBtn = document.querySelector(".close");
const main = document.querySelector("main");
const circle = document.querySelectorAll(".circle");
const duo = document.querySelector(".duo");
const win_lose = document.querySelector(".win_lose");
const leftDiv = document.querySelector(".left");
const rightDiv = document.querySelector(".right");
const scorText = document.querySelector("span");
const h3Text = document.querySelector("#h3")
const footer = document.querySelector("fotter")
console.log(footer);

let spells = [
  '<img src="./images/blueCircle.svg" alt="paper"  /> ',
  '<img src="./images/yellowCircle.svg" alt="paper" />',
  '<img src="./images/redCircle.svg" alt="paper" />',
];

let choosenSpall = null;
let choosetHtml = "";
let rightDivHtml = "";
let score = 0;

console.log(score);

rulesBtn.addEventListener("click", () => {
  rules.classList.toggle("hidden");
  console.log(rules);
});
closeBtn.addEventListener("click", () => {
  rules.classList.toggle("hidden");
});
circle.forEach((item) => {
  item.addEventListener("click", () => {
    choosenSpall = item.id;
    console.log(choosenSpall);

    choosetHtml = spells[choosenSpall];
    let randomIndex = Math.floor(Math.random() * 3);
    leftDiv.innerHTML = choosetHtml + ` <p>YOU PICKED</p>`;
    rightDiv.innerHTML = spells[randomIndex] + `<p>THE HOUSE PICKED</p>`;
    main.classList.toggle("hidden");
    duo.classList.toggle("hidden");
    win_lose.classList.toggle("hidden");
    // footer.computedStyleMap.margin = "52px"
    if (choosenSpall == randomIndex) {
        h3Text.textContent = "DROW"
      console.log("drow");
    } else if (
      (choosenSpall == 0 && randomIndex == 2) ||
      (choosenSpall == 1 && randomIndex == 0) ||
      (choosenSpall == 2 && randomIndex == 1)
    ) {
      score++;
      scorText.textContent = score;
      h3Text.textContent = "YOU WIN"

      console.log("you win");
    } else {
      console.log("you lose");
      // თუ სქორი = 0 სქორი აღარ მოაკლდება
      score && score--;   
      scorText.textContent = score;
      h3Text.textContent = "YOU LOSE"

    }
  });
});
win_lose.addEventListener("click", () => {
  duo.classList.toggle("hidden");
  main.classList.toggle("hidden");
  win_lose.classList.toggle("hidden");
});
