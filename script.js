console.log("from script file");const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const restartButton = document.getElementById('restartButton');

const gridSize = 20;
const canvasSize = 400;

let snake = [{ x: 10, y: 10 }];
let food = {};
let dx = 0; // x-direction
let dy = 0; // y-direction
let score = 0;
let gameInterval;
let isGameOver = false;

// Fungsi untuk membuat makanan
function createFood() {
    food = {
        x: Math.floor(Math.random() * (canvasSize / gridSize)),
        y: Math.floor(Math.random() * (canvasSize / gridSize))
    };
}

// Fungsi untuk menggambar semua objek
function draw() {
    ctx.clearRect(0, 0, canvasSize, canvasSize);

    // Menggambar ular
    ctx.fillStyle = 'lime';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
    });

    // Menggambar makanan
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);
}

// Fungsi untuk memperbarui posisi ular
function update() {
    if (isGameOver) return;

    const head = { x: snake[0].x + dx, y: snake[0].y + dy };

    // Periksa tabrakan dengan dinding
    if (head.x < 0 || head.x >= canvasSize / gridSize || head.y < 0 || head.y >= canvasSize / gridSize) {
        gameOver();
        return;
    }

    // Periksa tabrakan dengan badan sendiri
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            gameOver();
            return;
        }
    }

    snake.unshift(head);

    // Periksa apakah ular memakan makanan
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreElement.textContent = score;
        createFood();
    } else {
        snake.pop();
    }

    draw();
}

// Fungsi untuk mengontrol pergerakan ular
function changeDirection(event) {
    const key = event.keyCode;
    const LEFT_KEY = 37;
    const UP_KEY = 38;
    const RIGHT_KEY = 39;
    const DOWN_KEY = 40;

    const goingUp = dy === -1;
    const goingDown = dy === 1;
    const goingRight = dx === 1;
    const goingLeft = dx === -1;

    if (key === LEFT_KEY && !goingRight) {
        dx = -1;
        dy = 0;
    } else if (key === UP_KEY && !goingDown) {
        dx = 0;
        dy = -1;
    } else if (key === RIGHT_KEY && !goingLeft) {
        dx = 1;
        dy = 0;
    } else if (key === DOWN_KEY && !goingUp) {
        dx = 0;
        dy = 1;
    }
}

// Fungsi untuk menangani game over
function gameOver() {
    isGameOver = true;
    clearInterval(gameInterval);
    alert('Game Over! Skor Anda: ' + score);
}

// Fungsi untuk memulai ulang permainan
function restartGame() {
    snake = [{ x: 10, y: 10 }];
    dx = 0;
    dy = 0;
    score = 0;
    scoreElement.textContent = score;
    isGameOver = false;
    createFood();
    draw();
    if (gameInterval) clearInterval(gameInterval);
    gameInterval = setInterval(update, 100);
}

// Event listeners
document.addEventListener('keydown', changeDirection);
restartButton.addEventListener('click', restartGame);

// Mulai permainan saat halaman dimuat
restartGame();