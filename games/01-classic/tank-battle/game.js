const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const ammoDisplay = document.getElementById("ammoDisplay");
const hitDisplay = document.getElementById("hitDisplay");
const enemyStateDisplay = document.getElementById(
    "enemyStateDisplay"
);

const player = new Tank(300, 180, "#4f7942");
const enemy = new Tank(100, 100, "#b45343");

enemy.speed = 85;

const walls = buildWalls(LEVEL_MAP, TILE_SIZE);

const enemyAI = new EnemyAI(enemy, [
    { x: 120, y: 60 },
    { x: 60, y: 60 },
    { x: 60, y: 200 },
    { x: 120, y: 200 }
]);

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

    const x = muzzle.x + Math.cos(player.angle) * 4;
    const y = muzzle.y + Math.sin(player.angle) * 4;

    projectiles.push(
        new Projectile(x, y, player.angle)
    );

    ammunition--;
    fireCooldown = FIRE_INTERVAL;

    ammoDisplay.textContent = ammunition;
}

// Shared tank movement within this game.
function tryMoveTank(
    tank,
    otherTank,
    dx,
    dy,
    deltaTime
) {
    if (
        (dx === 0 && dy === 0) ||
        deltaTime <= 0
    ) {
        return true;
    }

    const previousX = tank.x;
    const previousY = tank.y;
    const previousAngle = tank.angle;

    tank.move(dx, dy, deltaTime);

    tank.constrain(
        canvas.width,
        canvas.height
    );

    const bounds = tank.getBounds();

    const collidedWithTank = aabbOverlap(
        bounds,
        otherTank.getBounds()
    );

    const collidedWithWall = walls.some(wall =>
        aabbOverlap(bounds, wall.getBounds())
    );

    const didNotMove =
        tank.x === previousX &&
        tank.y === previousY;

    if (
        collidedWithTank ||
        collidedWithWall ||
        didNotMove
    ) {
        tank.x = previousX;
        tank.y = previousY;
        tank.angle = previousAngle;

        return false;
    }

    return true;
}

// Player movement
function movePlayer(dx, dy, deltaTime) {
    return tryMoveTank(
        player,
        enemy,
        dx,
        dy,
        deltaTime
    );
}

// Enemy movement
function moveEnemy(dx, dy, deltaTime) {
    return tryMoveTank(
        enemy,
        player,
        dx,
        dy,
        deltaTime
    );
}

// Projectile collision processing
function processProjectileCollisions() {
    const remainingProjectiles = [];

    for (const projectile of projectiles) {
        if (
            projectile.isExpired(
                canvas.width,
                canvas.height
            )
        ) {
            continue;
        }

        const collidedWithWall = walls.some(wall =>
            circleIntersectsAABB(
                projectile,
                wall.getBounds()
            )
        );

        if (collidedWithWall) {
            continue;
        }

        if (circleIntersectsTank(projectile, enemy)) {
            hits++;
            hitDisplay.textContent = hits;

            continue;
        }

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

    movePlayer(dx, dy, deltaTime);

    // Update enemy artificial intelligence.
    enemyAI.update(
        deltaTime,
        player,
        moveEnemy
    );

    enemyStateDisplay.textContent = enemyAI.state;

    fireCooldown = Math.max(
        0,
        fireCooldown - deltaTime
    );

    for (const projectile of projectiles) {
        projectile.update(deltaTime);
    }

    if (keys.has("Space")) {
        fire();
    }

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

    for (const wall of walls) {
        wall.render(ctx);
    }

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

// Initialize HUD.
ammoDisplay.textContent = ammunition;
hitDisplay.textContent = hits;
enemyStateDisplay.textContent = enemyAI.state;

// Start game.
requestAnimationFrame(gameLoop);