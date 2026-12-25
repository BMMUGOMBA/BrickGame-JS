const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const ammoDisplay = document.getElementById("ammoDisplay");
const hitDisplay = document.getElementById("hitDisplay");

const player = new Tank(300, 180, "#4f7942");
const enemy = new Tank(100, 100, "#b45343");

const keys = new Set();

let projectiles = [];
let ammunition = 20;
let fireCooldown = 0;
let hits = 0;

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

// Player movement and collision resolution
function movePlayer(dx, dy, deltaTime) {
    // Save the previous valid state.
    const previousX = player.x;
    const previousY = player.y;
    const previousAngle = player.angle;

    // Attempt movement.
    player.move(dx, dy, deltaTime);

    player.constrain(
        canvas.width,
        canvas.height
    );

    // Check whether tanks overlap.
    const collided = aabbOverlap(
        player.getBounds(),
        enemy.getBounds()
    );

    if (collided) {
        // Restore the previous valid state.
        player.x = previousX;
        player.y = previousY;
        player.angle = previousAngle;
    }
}

// Projectile collision detection
function processProjectileCollisions() {
    const remainingProjectiles = [];

    for (const projectile of projectiles) {

        // Remove expired projectiles.
        if (
            projectile.isExpired(
                canvas.width,
                canvas.height
            )
        ) {
            continue;
        }

        // Detect collision with enemy.
        if (circleIntersectsTank(projectile, enemy)) {
            hits++;
            hitDisplay.textContent = hits;

            continue;
        }

        // Preserve active projectiles.
        remainingProjectiles.push(projectile);
    }

    projectiles = remainingProjectiles;
}

// Simulation
function update(deltaTime) {
    let dx = 0;
    let dy = 0;

    if (keys.has("ArrowUp")) dy--;
    if (keys.has("ArrowDown")) dy++;
    if (keys.has("ArrowLeft")) dx--;
    if (keys.has("ArrowRight")) dx++;

    // Move player with collision resolution.
    movePlayer(dx, dy, deltaTime);

    // Update firing cooldown.
    fireCooldown = Math.max(
        0,
        fireCooldown - deltaTime
    );

    // Update existing projectiles.
    for (const projectile of projectiles) {
        projectile.update(deltaTime);
    }

    // Process firing input.
    if (keys.has("Space")) {
        fire();
    }

    // Detect hits and remove expired objects.
    processProjectileCollisions();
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

// Initialize the HUD.
ammoDisplay.textContent = ammunition;
hitDisplay.textContent = hits;

// Start the game loop.
requestAnimationFrame(gameLoop);