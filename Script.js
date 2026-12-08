let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

// Game variables
let coins = 10000; // Initial coin count
let coinMultiplier = 1; // Default coin multiplier
let secondLife = false; // Default second life state
let isGameOver = false;
let score = 0; // Initial score
let highScore = 0; // Highest score
let gameInterval;

// Player and obstacle properties
let player = {
    x: 50,
    y: canvas.height - 50,
    width: 20,
    height: 30,
    color: "green",
    velocityY: 0,
    isJumping: false,
};

let obstacles = [];
let gravity = 0.5;
let jumpHeight = -12;

// Shop items
let shopItems = {
    coinMultiplier: { price: 400, multiplier: 0.1 },
    secondLife: { price: 800, purchased: false },
};

// Function to update the displayed coins
function updateCoinDisplay() {
    document.getElementById("coinDisplay").textContent = coins;
}

// Function to handle item purchases
function buyItem(itemName) {
    const item = shopItems[itemName];

    if (coins >= item.price) {
        coins -= item.price;

        if (itemName === "coinMultiplier") {
            coinMultiplier += item.multiplier;
            item.price = Math.ceil(item.price * 1.5); // Increase price for the next upgrade
            document.getElementById('coinMultiplierPrice').innerHTML=item.price;
            alert(`Coin Multiplier upgraded! New multiplier: ${coinMultiplier.toFixed(1)}`);
        } else if (itemName === "secondLife") {
            secondLife = true;
            item.purchased = true;
            document.getElementById("secondLifeButton").disabled = true; // Disable button
            alert("Second Life purchased! You now have a second chance.");
        }

        updateCoinDisplay();
    } else {
        alert("Not enough coins!");
    }
}

// Function to spawn obstacles
function spawnObstacle() {
    let height = Math.floor(Math.random() * 7 + 4) * 10; // Random height between 40 and 100
    let width = 20;
    let x = canvas.width;
    let y = canvas.height - height;

    obstacles.push({ x, y, width, height, color: "brown" });
}

// Function to draw the player
function drawPlayer() {
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

// Function to draw obstacles
function drawObstacles() {
    ctx.fillStyle = "brown";
    obstacles.forEach((obs) => {
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
    });
}

// Function to update obstacles
function updateObstacles() {
    obstacles.forEach((obs) => {
        obs.x -= 5; // Move obstacles to the left
    });

    // Remove obstacles that are off-screen
    obstacles = obstacles.filter((obs) => obs.x + obs.width > 0);
}

// Function to handle player jump
function handleJump() {
    if (!player.isJumping) {
        player.velocityY = jumpHeight;
        player.isJumping = true;
    }
}

// Function to update player
function updatePlayer() {
    player.y += player.velocityY;
    player.velocityY += gravity;

    // Prevent falling below ground
    if (player.y + player.height >= canvas.height) {
        player.y = canvas.height - player.height;
        player.isJumping = false;
    }
}

// Function to detect collision
function detectCollision() {
    for (let obs of obstacles) {
        if (
            player.x < obs.x + obs.width &&
            player.x + player.width > obs.x &&
            player.y < obs.y + obs.height &&
            player.y + player.height > obs.y
        ) {
            if (secondLife) {
                secondLife = false;
                obstacles = []; // Clear obstacles
                alert("Second Life used! Continue playing.");
                secondLifeButton.disabled = false;
                return;
            } else {
                isGameOver = true;
            }
        }
    }
}

// Function to start the game loop
function gameLoop() {
    if (isGameOver) {
        clearInterval(gameInterval);
        ctx.fillStyle = "red";
        ctx.font = "30px Arial";
        ctx.fillText("Game Over!", canvas.width / 2 - 100, canvas.height / 2);
        ctx.fillText(`Score: ${Math.floor(score)}`, canvas.width / 2 - 80, canvas.height / 2 + 40);

        // Calculate coins earned and add to total coins
        let coinsEarned = Math.floor(score * coinMultiplier);
        coins += coinsEarned;

        // Update high score
        if (score > highScore) {
            highScore = score;
        }

        // Display game over menu
        showRetryMenu(coinsEarned);
        updateCoinDisplay();
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawPlayer();
    drawObstacles();

    updatePlayer();
    updateObstacles();

    detectCollision();

    // Spawn new obstacles at intervals
    if (score % 60 === 0) {
        spawnObstacle();
    }

    // Increment score over time
    if (!isGameOver) {
        score += 1;
    }

    // Display score
    ctx.fillStyle = "black";
    ctx.font = "20px Arial";
    ctx.fillText(`Score: ${Math.floor(score)}`, 10, 20);
    ctx.fillText(`High Score: ${Math.floor(highScore)}`, 10, 40);
}

// Function to show the retry menu
function showRetryMenu(coinsEarned) {
    document.getElementById("retryMenu").style.display = "block";
    document.getElementById("canvas").style.display = "none";

    // Display score and coins earned
    document.getElementById("finalScore").textContent = `Score: ${Math.floor(score)}`;
    document.getElementById("coinsEarned").textContent = `Coins Earned: ${coinsEarned}`;
    document.getElementById("highScore").textContent = `High Score: ${Math.floor(highScore)}`;
}

// Function to show the shop
function showShop() {
    document.getElementById("homeMenu").style.display = "none";
    document.getElementById("retryMenu").style.display = "none";
    document.getElementById("shopMenu").style.display = "block";
    updateCoinDisplay();
}

// Function to go home
function goHome() {
    document.getElementById("homeMenu").style.display = "block";
    document.getElementById("shopMenu").style.display = "none";
    document.getElementById("retryMenu").style.display = "none";
    document.getElementById("canvas").style.display = "none";
}

// Function to start the game
function startGame() {
    document.getElementById("homeMenu").style.display = "none";
    document.getElementById("shopMenu").style.display = "none";
    document.getElementById("retryMenu").style.display = "none";
    document.getElementById("canvas").style.display = "block";
    score = 0;
    isGameOver = false;
    obstacles = [];
    gameInterval = setInterval(gameLoop, 1000 / 60);
}

// Event listener for jumping
window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
        handleJump();
    }
});
// Event listener for touch (touchstart) jump
window.addEventListener("touchstart", (e) => {
    handleJump();
});

// Event listener for mouse click (click) jump
window.addEventListener("mousedown", (e) => {
    handleJump();
});
// Initialize shop items
function initializeShop() {
    const secondLifeButton = document.getElementById("secondLifeButton");
    if (shopItems.secondLife.purchased) {
        secondLifeButton.disabled = true;
    }

    document.getElementById("coinMultiplierPrice").textContent = shopItems.coinMultiplier.price;
}

// On page load
updateCoinDisplay();
initializeShop();
