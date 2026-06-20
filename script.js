


const board = document.querySelector(".bord");
const scoreEl = document.querySelector("#score");
const highScoreEl = document.querySelector("#high-score");
const timeEl = document.querySelector("#time");

const blockSize = 50;
const boardWidth = board.clientWidth;
const boardHeight = board.clientHeight;

const cols = Math.floor(boardWidth / blockSize);
const rows = Math.floor(boardHeight / blockSize);

const blocks = {};
let snake = [{ x: 5,y:4 }, { x: 5, y: 4 }];
let food = { x: 0, y: 0 };
let direction = "right";
let score = 0;
let seconds = 0;

// १. ग्रिड आणि ब्लॉक्स तयार करणे
board.style.gridTemplateColumns = `repeat(${cols}, ${blockSize}px)`;
board.innerHTML = "";

for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
        const block = document.createElement("div");
        block.classList.add("box");
        blocks[`${r}-${c}`] = block;
        board.appendChild(block);
    }
}

// २. रँडम अन्न तयार करणे
function createFood() {
    food.x = Math.floor(Math.random() * rows);
    food.y = Math.floor(Math.random() * cols);
}

// ३. वेळ मोजणे (Timer)
setInterval(() => {
    seconds++;
    let mins = Math.floor(seconds / 60);
    let secs = seconds % 60;
    timeEl.innerText = `${mins < 10 ? '0' + mins : mins}:${secs < 10 ? '0' + secs : secs}`;
}, 1000);

// ४. रेंडर फंक्शन
function render() {
    // जुना डेटा पुसणे
    document.querySelectorAll(".fill, .food").forEach(el => {
        el.classList.remove("fill", "food");
    });

    // साप दाखवणे
    snake.forEach(seg => {
        if (blocks[`${seg.x}-${seg.y}`]) blocks[`${seg.x}-${seg.y}`].classList.add("fill");
    });

    // अन्न दाखवणे
    if (blocks[`${food.x}-${food.y}`]) {
        blocks[`${food.x}-${food.y}`].classList.add("food");
    }
}

// ५. मुख्य हालचाल (Movement Logic)
const gameLoop = setInterval(() => {
    let head = { ...snake[0] };

    if (direction === "right") head.y++;
    if (direction === "left") head.y--;
    if (direction === "up") head.x--;
    if (direction === "down") head.x++;

    // भिंतीला धडकले का?
    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        alert("Game Over! स्कोर: " + score);
        clearInterval(gameLoop);
        location.reload(); // गेम रिस्टार्ट करण्यासाठी
        return;
    }

    // साप अन्न खातोय का?
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreEl.innerText = score;
        createFood(); // नवीन अन्न तयार करा
        // pop() न केल्यामुळे सापाची लांबी वाढेल
    } else {
        snake.pop(); // अन्न खाल्ले नसेल तर शेपटी काढा
    }

    snake.unshift(head);
    render();
}, 500);

createFood();
render();

// कीबोर्ड कंट्रोल्स
window.addEventListener("keydown", e => {
    if (e.key === "ArrowUp" && direction !== "down") direction = "up";
    if (e.key === "ArrowDown" && direction !== "up") direction = "down";
    if (e.key === "ArrowLeft" && direction !== "right") direction = "left";
    if (e.key === "ArrowRight" && direction !== "left") direction = "right";
});