class Tank {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.width = 40;
        this.height = 40;
        this.speed = 150;
        this.color = color;
    }

    move(dx, dy, deltaTime) {
        const length = Math.hypot(dx, dy);

        if (length === 0) {
            return;
        }

        dx /= length;
        dy /= length;

        this.x += dx * this.speed * deltaTime;
        this.y += dy * this.speed * deltaTime;
    }

    constrain(boundsWidth, boundsHeight) {
        this.x = Math.max(
            0,
            Math.min(boundsWidth - this.width, this.x)
        );

        this.y = Math.max(
            0,
            Math.min(boundsHeight - this.height, this.y)
        );
    }

    render(ctx) {
        // Tank body
        ctx.fillStyle = this.color;
        ctx.fillRect(
            this.x,
            this.y,
            this.width,
            this.height
        );

        // Left and right tracks
        ctx.fillStyle = "#263321";

        ctx.fillRect(this.x, this.y, 6, 40);
        ctx.fillRect(this.x + 34, this.y, 6, 40);

        // Turret
        ctx.fillStyle = "#83956d";
        ctx.fillRect(
            this.x + 10,
            this.y + 10,
            20,
            20
        );

        // Barrel
        ctx.fillStyle = "#263321";
        ctx.fillRect(
            this.x + 17,
            this.y,
            6,
            18
        );
    }
}