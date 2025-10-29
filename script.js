let cards = [];
let sum = 0;
let hasBlackJack = false;
let isAlive = false;
let message = "";
let messageEl = document.getElementById("message-el");
let sumL = document.getElementById("sum-l");
let cardl = document.getElementById("card-el");
let player = {
  name: "abas",
  money: 200,
};

document.getElementById("player-el").textContent =
  player.name + ": " + player.money;
function getRandomNumber() {
  let qasim = Math.floor(Math.random() * 13) + 1;
  if (qasim === 1) {
    return 11;
  } else if (qasim > 10) {
    return 10;
  }
  return qasim;
}
function startGame() {
  isAlive = true;
  let firstCard = getRandomNumber();
  let secondCard = getRandomNumber();
  sum = firstCard + secondCard;
  cards = [firstCard, secondCard];
  renderGame();
}

function renderGame() {
  if (sum <= 20) {
    message = "do you want to draw a new card?";
  } else if (sum === 21) {
    message = "you've got blackjack!";
    hasBlackJack = true;
  } else {
    message = "you're out of the game!";
    isAlive = false;
  }
  messageEl.textContent = message;
  sumL.textContent = "sum: " + sum;
  cardl.textContent = "Cards ";
  for (let i = 0; i < cards.length; i++) {
    cardl.textContent += cards[i] + " ";
  }
}
function newCard() {
  if (isAlive === true && hasBlackJack === false) {
    let thirdCard = getRandomNumber();
    sum += thirdCard;
    cards.push(thirdCard);
    renderGame();
  }
}
