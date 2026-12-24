class Projectile {
    constructor(x, y, angle) {
        this.x = x;
        this.y = y;
        this.radius = 3;
        this.speed = 320;
        this.lifetime = 3;

        // Calculate velocity components.
        this.vx = Math.cos(angle) * this.speed;
        this.vy = Math.sin(angle) * this.speed;
    }

    update(deltaTime) {
        this.x += this.vx * deltaTime;
        this.y += this.vy * deltaTime;

        this.lifetime -= deltaTime;
    }

    isExpired(boundsWidth, boundsHeight) {
        return (
            this.lifetime <= 0 ||
            this.x + this.radius < 0 ||
            this.x - this.radius > boundsWidth ||
            this.y + this.radius < 0 ||
            this.y - this.radius > boundsHeight
        );
    }

    render(ctx) {
        ctx.fillStyle = "#f5c542";

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();
    }
}