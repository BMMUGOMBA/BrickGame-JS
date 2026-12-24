class Tank {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.width = 40;
        this.height = 40;
        this.speed = 150;
        this.color = color;

        // Initially face upwards.
        this.angle = -Math.PI / 2;
    }

    move(dx, dy, deltaTime) {
        const length = Math.hypot(dx, dy);

        if (length === 0) {
            return;
        }

        // Calculate facing direction.
        this.angle = Math.atan2(dy, dx);

        // Normalize movement vector.
        dx /= length;
        dy /= length;

        // Update position.
        this.x += dx * this.speed * deltaTime;
        this.y += dy * this.speed * deltaTime;
    }

    constrain(boundsWidth, boundsHeight) {
    const bounds = this.getBounds();

    if (bounds.left < 0) {
        this.x -= bounds.left;
    } else if (bounds.right > boundsWidth) {
        this.x -= bounds.right - boundsWidth;
    }

    if (bounds.top < 0) {
        this.y -= bounds.top;
    } else if (bounds.bottom > boundsHeight) {
        this.y -= bounds.bottom - boundsHeight;
    }
}

    render(ctx) {
        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;

        ctx.save();

        // Move origin to tank centre.
        ctx.translate(centerX, centerY);

        // Rotate local coordinate system.
        ctx.rotate(this.angle);

        // Tank body.
        ctx.fillStyle = this.color;
        ctx.fillRect(-20, -20, 40, 40);

        // Tracks.
        ctx.fillStyle = "#263321";
        ctx.fillRect(-20, -20, 40, 6);
        ctx.fillRect(-20, 14, 40, 6);

        // Turret.
        ctx.fillStyle = "#83956d";
        ctx.fillRect(-10, -10, 20, 20);

        // Barrel points right in local coordinates.
        ctx.fillStyle = "#263321";
        ctx.fillRect(0, -3, 20, 6);

        ctx.restore();
    }

    getMuzzlePosition() {
    const centerX = this.x + this.width / 2;
    const centerY = this.y + this.height / 2;

    const distance = 20;

    return {
        x: centerX + Math.cos(this.angle) * distance,
        y: centerY + Math.sin(this.angle) * distance
    };
}

getBounds() {
    const halfWidth = this.width / 2;
    const halfHeight = this.height / 2;

    const centerX = this.x + halfWidth;
    const centerY = this.y + halfHeight;

    const cos = Math.abs(Math.cos(this.angle));
    const sin = Math.abs(Math.sin(this.angle));

    const extentX =
        halfWidth * cos + halfHeight * sin;

    const extentY =
        halfWidth * sin + halfHeight * cos;

    return {
        left: centerX - extentX,
        right: centerX + extentX,
        top: centerY - extentY,
        bottom: centerY + extentY
    };
}
}