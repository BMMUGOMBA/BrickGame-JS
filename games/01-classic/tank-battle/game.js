const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const ammoDisplay = document.getElementById("ammoDisplay");

const player = new Tank(300, 180, "#4f7942");
const enemy = new Tank(100, 100, "#b45343");

const keys = new Set();

let projectiles = [];
let ammunition = 20;
let fireCooldown = 0;

const FIRE_INTERVAL = 0.25;

// Input handling
document.addEventListener("keydown", event => {
    if (
        event.code.startsWith("Arrow") ||
        event.code === "Space"
    ) {
        event.preventDefault();
        keys.add(event.code);
    }
});

document.addEventListener("keyup", event => {
    keys.delete(event.code);
});

window.addEventListener("blur", () => {
    keys.clear();
});

// Firing controller
function fire() {
    if (ammunition <= 0 || fireCooldown > 0) {
        return;
    }

    const muzzle = player.getMuzzlePosition();

    // Position projectile beyond the barrel.
    const x = muzzle.x + Math.cos(player.angle) * 4;
    const y = muzzle.y + Math.sin(player.angle) * 4;

    const projectile = new Projectile(
        x,
        y,
        player.angle
    );

    projectiles.push(projectile);

    ammunition--;
    fireCooldown = FIRE_INTERVAL;

    ammoDisplay.textContent = ammunition;
}

// Simulation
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

    // Update firing cooldown.
    fireCooldown = Math.max(
        0,
        fireCooldown - deltaTime
    );

    // Update existing projectiles.
    for (const projectile of projectiles) {
        projectile.update(deltaTime);
    }

    // Remove expired projectiles.
    projectiles = projectiles.filter(
        projectile => !projectile.isExpired(
            canvas.width,
            canvas.height
        )
    );

    // Process firing input.
    if (keys.has("Space")) {
        fire();
    }
}

// Rendering
function render() {
    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    player.render(ctx);
    enemy.render(ctx);

    for (const projectile of projectiles) {
        projectile.render(ctx);
    }
}

// Game loop
let previousTime = null;

function gameLoop(currentTime) {
    const deltaTime = previousTime === null
        ? 0
        : Math.min(
            (currentTime - previousTime) / 1000,
            0.05
        );

    previousTime = currentTime;

    update(deltaTime);
    render();

    requestAnimationFrame(gameLoop);
}

ammoDisplay.textContent = ammunition;

requestAnimationFrame(gameLoop);