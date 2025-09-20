
const canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");

let canvasWidth = canvas.width;
let canvasHeight = canvas.height;

let blockSize = 25;

// Snake
let snakeX, snakeY, directionX, directionY, snakeBody;

// Food
let foodX, foodY;

// Score & Game
let score, gameOver, speed, gameLoop;

function initGame() {
    snakeX = 5 * blockSize;
    snakeY = 5 * blockSize;
    directionX = 0;
    directionY = 0;
    snakeBody = [];
    score = 0;
    speed = 10;
    gameOver = false;

    document.getElementById("score").innerText = "Score: " + score;

    foodX = Math.floor(Math.random() * (canvasWidth / blockSize)) * blockSize;
    foodY = Math.floor(Math.random() * (canvasHeight / blockSize)) * blockSize;

    if (gameLoop) clearInterval(gameLoop);
    gameLoop = setInterval(startGame, 1000 / speed);
}

function startGame() {
    if (gameOver) return;

    // Dhaqaaq
    snakeX += directionX * blockSize;
    snakeY += directionY * blockSize;

    // Hubi gidaarka
    if (snakeX < 0 || snakeX >= canvasWidth || snakeY < 0 || snakeY >= canvasHeight) {
        endGame();
        return;
    }

    // Hubi isku dhac
    for (let part of snakeBody) {
        if (snakeX === part[0] && snakeY === part[1]) {
            endGame();
            return;
        }
    }

    // Nadiifi
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    // Sawir Food
    ctx.fillStyle = "green";
    ctx.fillRect(foodX, foodY, blockSize, blockSize);

    // Cunid
    if (snakeX === foodX && snakeY === foodY) {
        snakeBody.push([foodX, foodY]);
        score++;
        document.getElementById("score").innerText = "Score: " + score;

        // Food cusub
        foodX = Math.floor(Math.random() * (canvasWidth / blockSize)) * blockSize;
        foodY = Math.floor(Math.random() * (canvasHeight / blockSize)) * blockSize;

        // Kordhi speed
        if (score % 3 === 0) {
            speed += 2;
            clearInterval(gameLoop);
            gameLoop = setInterval(startGame, 1000 / speed);
        }
    }

    // Update body
    snakeBody.unshift([snakeX, snakeY]);
    snakeBody.pop();

    // Sawir Snake
    ctx.fillStyle = "red";
    ctx.fillRect(snakeX, snakeY, blockSize, blockSize);
    for (let i = 0; i < snakeBody.length; i++) {
        ctx.fillRect(snakeBody[i][0], snakeBody[i][1], blockSize, blockSize);
    }
}

function endGame() {
    gameOver = true;
    ctx.fillStyle = "black";
    ctx.font = "30px Arial";
    ctx.fillText("GAME OVER", canvasWidth / 4, canvasHeight / 2);
}

// Controls
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && directionY === 0) {
        directionX = 0;
        directionY = -1;
    } else if (e.key === "ArrowDown" && directionY === 0) {
        directionX = 0;
        directionY = 1;
    } else if (e.key === "ArrowLeft" && directionX === 0) {
        directionX = -1;
        directionY = 0;
    } else if (e.key === "ArrowRight" && directionX === 0) {
        directionX = 1;
        directionY = 0;
    }
});

// Buttons
document.getElementById("startBtn").addEventListener("click", () => {
    initGame();
});
document.getElementById("restartBtn").addEventListener("click", () => {
    initGame();
});
