function aabbOverlap(a, b) {
    return (
        a.left < b.right &&
        a.right > b.left &&
        a.top < b.bottom &&
        a.bottom > b.top
    );
}

function circleIntersectsTank(circle, tank) {
    const centerX = tank.x + tank.width / 2;
    const centerY = tank.y + tank.height / 2;

    // Position relative to tank centre.
    const dx = circle.x - centerX;
    const dy = circle.y - centerY;

    const cos = Math.cos(tank.angle);
    const sin = Math.sin(tank.angle);

    // Apply inverse rotation.
    const localX = dx * cos + dy * sin;
    const localY = -dx * sin + dy * cos;

    const halfWidth = tank.width / 2;
    const halfHeight = tank.height / 2;

    // Find closest point on the rectangle.
    const closestX = Math.max(
        -halfWidth,
        Math.min(halfWidth, localX)
    );

    const closestY = Math.max(
        -halfHeight,
        Math.min(halfHeight, localY)
    );

    // Calculate squared distance.
    const distanceX = localX - closestX;
    const distanceY = localY - closestY;

    const distanceSquared =
        distanceX * distanceX +
        distanceY * distanceY;

    return distanceSquared <=
        circle.radius * circle.radius;
}

function circleIntersectsAABB(circle, bounds) {
    const closestX = Math.max(
        bounds.left,
        Math.min(circle.x, bounds.right)
    );

    const closestY = Math.max(
        bounds.top,
        Math.min(circle.y, bounds.bottom)
    );

    const dx = circle.x - closestX;
    const dy = circle.y - closestY;

    return (
        dx * dx + dy * dy <=
        circle.radius * circle.radius
    );
}