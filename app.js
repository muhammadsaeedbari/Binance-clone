// Select the image and all the paragraphs
const displayImage = document.querySelector(".mobiledivimages");
const textItems = document.querySelectorAll(".item p");

// Loop through each paragraph and add a click event
textItems.forEach((p) => {
    p.addEventListener("click", function() {
        // Change the image source based on the text inside the <p>
        const choice = this.innerText.toLowerCase();
        
        if (choice === "desktop") {
              displayImage.style.display= "flex"
            displayImage.style.justifySelf = "center"
            displayImage.style.width = "100%"
            displayImage.src = "./images/Dexktop.png";
        } else if (choice === "lite") {
            displayImage.style.display= "flex"
            displayImage.style.justifySelf = "center"
            displayImage.style.width = "50%"
            displayImage.src = "./images/lite.png";
        } else if (choice === "pro") {
              displayImage.style.display= "flex"
            displayImage.style.justifySelf = "center"
            displayImage.style.width = "50%"
            displayImage.src = "./images/proimg.png";
        }
    });
});
const items = document.querySelectorAll('.item p');

items.forEach(item => {
    item.addEventListener('click', () => {
        // Remove 'active' class from all items
        items.forEach(i => i.classList.remove('active'));
        
        // Add 'active' class to the clicked item
        item.classList.add('active');
    });
});

const items1 = document.querySelectorAll('.item1 p');

items1.forEach(item => {
    item.addEventListener('click', () => {
        // Remove 'active' class from all items
        items1.forEach(i => i.classList.remove('active'));
        
        // Add 'active' class to the clicked item
        item.classList.add('active');
    });
});


const answers = {
    "1": `Binance is the best cryptocurrency exchange for traders because it offers deep liquidity, low fees, and a complete range of products including <span class="highlight"> Spot, Futures, Earn,</span> and <span class="highlight">P2P</span> markets. Users can track <span class="highlight"> crypto live prices,</span> explore <span class="highlight"> new cryptocurrencies,<span> and discover </span class="highlight"> top gaining cryptos </span> or <span class="highlight">top losing cryptocurrencies </span> directly on the platform. Binance also provides exclusive early access to token launches through <span class="highlight"> Binance MegaDrop</span> and innovative pre-listing projects via <span class="highlight"> Binance Alpha</span>. With strong security, global liquidity, and an easy-to-use interface, Binance remains the trusted choice for millions of crypto traders worldwide.`,
    "2": `Binance is the world's leading cryptocurrency exchange, catering to over 270 million registered users in over 180 countries. With low fees and over 500 cryptocurrencies to trade, Binance is the preferred exchange to trade Bitcoin, Altcoins, and other virtual assets.
<br><br> With Binance users can:
<ul class="faq-list">
    <li>Trade hundreds of cryptocurrencies on <span class="highlight">Spot, Margin</span>, and <span class="highlight">Futures</span> markets.</li>
    <li>Buy and sell cryptocurrencies with <span class="highlight">Binance P2P</span>.</li>
    <li>Earn interest on your crypto with <span class="highlight">Binance Earn</span>.</li>
    <li>Buy or earn new tokens on <span class="highlight">Binance Launchpool</span>, Airdrop, Megadrop, etc.</li>
    <li>Trade, stake, and loan NFTs on<span class="highlight"> Binance NFT</span> marketplace.</li>
</ul>
To get started, check out our <span class="highlight">learning</span>.`,

    "3": `You can buy via <span class="highlight">Credit Card</span>, <span class="highlight">Bank Deposit</span>, or P2P.`,
    "4": `Track prices live using our <span class="highlight">Markets</span> page or mobile app.`,
    "5": `Register, complete identity verification, and start trading on the <span class="highlight">Spot market</span>.`,
    "6": `Use <span class="highlight">Simple Earn</span> or <span class="highlight">Staking</span> to grow your assets.`
};
 var questiondiv = document.getElementById("questiondiv")
function expend(element) {
    // This identifies the specific box containing the clicked '+'
    const parentBox = element.parentElement; 
    
    const numId = parentBox.querySelector(".num").innerText;
    const answerContainer = parentBox.querySelector(".answer-text");

    if (answerContainer.innerHTML === "") {
        answerContainer.innerHTML = "<br>" + answers[numId];
        element.innerText = "-";
        
        // 1. ADD the style when opening
        parentBox.classList.add("questiondivstyle"); 
    } else {
        answerContainer.innerHTML = "";
        element.innerText = "+";
        
        // 2. REMOVE the style when closing
        parentBox.classList.remove("questiondivstyle"); 
    }
}

function tickUp() {
    const numElement = document.querySelector(".largenum");
    
    // 1. Get current value (removing commas)
    let currentVal = parseInt(numElement.innerText.replace(/,/g, ""));
    
    // 2. Decide how much to add (e.g., 5 to 15)
    const jump = Math.floor(Math.random() * 20) + 5;
    const targetVal = currentVal + jump;

    // 3. Create the "Visible" counting effect
    let counterInterval = setInterval(() => {
        if (currentVal < targetVal) {
            currentVal++; // Add 1
            numElement.innerText = currentVal.toLocaleString(); // Update display
        } else {
            clearInterval(counterInterval); // Stop when target reached
        }
    }, 100); // Speed: 50ms per digit (lower is faster)
}

// Start the pulse every 5 seconds
setInterval(tickUp, 5000);


function toggleTheme() {
    const body = document.body;
    const isDark = body.classList.toggle('dark-theme');
    
    // Save preference
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// Apply saved theme on page load
window.onload = () => {
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-theme');
        if (themeToggle) themeToggle.checked = true; // This keeps the switch 'ON'
    }
};



const themeToggle = document.getElementById('theme-toggle');

themeToggle.addEventListener('change', () => {
    // Only toggle the class. Do NOT use .style.backgroundColor
    document.body.classList.toggle('dark-theme');
    
    // Save the state so it stays after refresh
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

  