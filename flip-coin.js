const coinHeads = document.getElementById('coin-heads');
const coinTails = document.getElementById('coin-tails');

document.getElementById('btn_random').addEventListener("click", function() {
    
    const result = Math.random() < 0.5 ? "Heads" : "Tails";
    document.querySelector("#result-display").textContent = result;

    if(result === "Heads") {
        coinHeads.classList.remove("hidden");
        coinTails.classList.add("hidden");
    }
    else {
        coinHeads.classList.add('hidden');
        coinTails.classList.remove('hidden');
    }
})

// Press the coinHeads to visualize the same functionality as above
document.getElementById('coin-heads').addEventListener("click", function() {
    
    const result = Math.random() < 0.5 ? "Heads" : "Tails";
    document.querySelector("#result-display").textContent = result;

    if(result === "Heads") {
        coinHeads.classList.remove("hidden");
        coinTails.classList.add("hidden");
    }
    else {
        coinHeads.classList.add('hidden');
        coinTails.classList.remove('hidden');
    }
})

// Press the coinTails to visualize the same functionality as above
document.getElementById('coin-tails').addEventListener("click", function() {
    
    const result = Math.random() < 0.5 ? "Heads" : "Tails";
    document.querySelector("#result-display").textContent = result;

    if(result === "Heads") {
        coinHeads.classList.remove("hidden");
        coinTails.classList.add("hidden");
    }
    else {
        coinHeads.classList.add('hidden');
        coinTails.classList.remove('hidden');
    }
})

