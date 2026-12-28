// console.log('flip-coin.js file connected');
// const buttonRandom = document.getElementById('btn_random');
// const buttonRandom = document.querySelector('#btn_random');
// console.log(buttonRandom);

document.getElementById('btn_random').addEventListener("click", function() {
    console.log('Clicked the button');
})
const result = Math.random() < 0.5 ? "Heads" : "Tails";

// document.querySelector("#result").textContent = result;
