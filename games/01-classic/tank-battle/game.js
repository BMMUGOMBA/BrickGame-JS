const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const player = new Tank(300, 180, "#4f7942");

const enemy = new Tank(100, 100, "#b45343");

const keys = new Set();

document.addEventListener("keydown", event => {
    if (event.key.startsWith("Arrow")) {
        event.preventDefault();
        keys.add(event.key);
    }
});

document.addEventListener("keyup", event => {
    keys.delete(event.key);
});

window.addEventListener("blur", () => {
    keys.clear();
});

function update(deltaTime) {
    let dx = 0;
    let dy = 0;

    if (keys.has("ArrowUp")) dy--;
    if (keys.has("ArrowDown")) dy++;
    if (keys.has("ArrowLeft")) dx--;
    if (keys.has("ArrowRight")) dx++;

    player.move(dx, dy, deltaTime);

    player.constrain(
        canvas.width,
        canvas.height
    );
}

function render() {
    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    player.render(ctx);
    enemy.render(ctx);
}

let previousTime = performance.now();

function gameLoop(currentTime) {
    const deltaTime = Math.min(
        (currentTime - previousTime) / 1000,
        0.05
    );

    previousTime = currentTime;

    update(deltaTime);
    render();

    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);