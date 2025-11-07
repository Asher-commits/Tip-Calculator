const userInput = document.getElementById("userInput");

const tenButton = document.getElementById("10");

const fifteenButton = document.getElementById("15");

const twentyButton = document.getElementById("20");

const customTipInput = document.getElementById("customTip");

const customAmount = document.getElementById("customAmount");

const customButton = document.getElementById("custom");

const calculation = document.getElementById("calculation");

const resetButton = document.getElementById("reset");

const yesBtn = document.getElementById("yesBtn");

const split = document.getElementById("split");

const tipParagraph = document.getElementById("tipParagraph");




//Split bill feature
function splitBill(){
    
    yesBtn.addEventListener("click", function(){
        split.style.display = "inline";
    });

    split.addEventListener("input", function(){
        tipParagraph.style.display = "block";
    });

};

splitBill();


// Calculates 10% tip
function tenPercent(){
    tenButton.addEventListener("click", function(){
        const amount1 = userInput.value * tenButton.value / 100;
        calculation.textContent = `Tip: $${amount1}`;
    });
}

tenPercent();

// Calculates 15% tip

function fifteenPercent(){
    fifteenButton.addEventListener("click", function(){
        const amount2 = userInput.value * fifteenButton.value / 100;
        calculation.textContent = `Tip: $${amount2}`;
    });

}

fifteenPercent();

// Calculates 20% tip

function twentyPercent(){
    twentyButton.addEventListener("click", function(){
     const amount3 = userInput.value * twentyButton.value / 100;
        calculation.textContent = `Tip: $${amount3}`;
    });
}

twentyPercent();

// To add custom tip
customButton.addEventListener("click", function(){
    customAmount.textContent = "Your custom tip is: " + "$" + customTipInput.value;
});


// To reset and start over
resetButton.addEventListener("click", function(){
    location.reload();
});