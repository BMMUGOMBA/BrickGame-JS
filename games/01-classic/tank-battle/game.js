const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const tank = {
    x: 300,
    y: 180,
    witdh: 40,
    height: 40,
    speed: 150
};

const keys = new Set();

document.addEventListener("keydown", event => {
    if(event.key.startsWith("Arrow")){
        event.preventDefault();
        keys.add(event.key);
    }
});

document.addEventListener("keyup", event => {
    keys.delete(event.key);
});

function update(deltaTime)
{
    let dx = 0;
    let dy = 0;

    if(keys.has("ArrowUp")) dy--;
    if (keys.has("ArrowDown")) dy++;
    if (keys.has("ArrowLeft")) dx--;
    if (keys.has("ArrowRight")) dx++;

    const length = Math.hypot(dx,dy);

    if(length > 0)
    {
        dx /= length;
        dy /= length;
    }

    tank.x += dx * tank.speed * deltaTime;
    tank.y += dy * tank.speed * deltaTime;

    tank.x = Math.max(
        0,
        Math.min(canvas.width - tank.width, tank.x)
    );

    tank.y = Math.max(
        0,
        Math.min(canvas.height - tank.height, tank.y)
    );
}

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Tank body
    ctx.fillStyle = "#35452c";
    ctx.fillRect(
        tank.x,
        tank.y,
        tank.width,
        tank.height
    );

    // Tank turret
    ctx.fillStyle = "#62784b";
    ctx.fillRect(tank.x + 10, tank.y + 10, 20, 20);

    // Tank barrel
    ctx.fillStyle = "#263321";
    ctx.fillRect(tank.x + 17, tank.y, 6, 18);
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