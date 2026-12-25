const AI_STATE = Object.freeze({
    PATROL: "PATROL",
    CHASE: "CHASE",
    AVOID: "AVOID"
});

class EnemyAI {
    constructor(tank, waypoints) {
        this.tank = tank;
        this.waypoints = waypoints;
        this.waypointIndex = 0;

        this.state = AI_STATE.PATROL;

        this.detectionRadius = 220;
        this.exitRadius = 260;
        this.stoppingDistance = 65;

        this.avoidDirection = null;
        this.avoidTime = 0;
        this.resumeState = AI_STATE.PATROL;
    }

    getCenter(tank) {
        return {
            x: tank.x + tank.width / 2,
            y: tank.y + tank.height / 2
        };
    }

    update(deltaTime, player, tryMove) {
        if (deltaTime <= 0) {
            return;
        }

        // Continue obstacle avoidance.
        if (this.state === AI_STATE.AVOID) {
            const moved = tryMove(
                this.avoidDirection.x,
                this.avoidDirection.y,
                deltaTime
            );

            this.avoidTime -= deltaTime;

            if (!moved || this.avoidTime <= 0) {
                this.state = this.resumeState;
                this.avoidDirection = null;
            }

            return;
        }

        const enemyCenter = this.getCenter(this.tank);
        const playerCenter = this.getCenter(player);

        const playerDistance = Math.hypot(
            playerCenter.x - enemyCenter.x,
            playerCenter.y - enemyCenter.y
        );

        // State transitions.
        if (
            this.state === AI_STATE.PATROL &&
            playerDistance <= this.detectionRadius
        ) {
            this.state = AI_STATE.CHASE;
        } else if (
            this.state === AI_STATE.CHASE &&
            playerDistance >= this.exitRadius
        ) {
            this.state = AI_STATE.PATROL;
        }

        let destination;

        if (this.state === AI_STATE.CHASE) {

            // Stop when sufficiently close.
            if (playerDistance <= this.stoppingDistance) {
                return;
            }

            destination = playerCenter;

        } else {
            destination = this.waypoints[
                this.waypointIndex
            ];
        }

        const dx = destination.x - enemyCenter.x;
        const dy = destination.y - enemyCenter.y;

        const distance = Math.hypot(dx, dy);

        // Advance to the next patrol waypoint.
        if (distance <= 3) {

            if (this.state === AI_STATE.PATROL) {
                this.waypointIndex =
                    (this.waypointIndex + 1) %
                    this.waypoints.length;
            }

            return;
        }

        // Prevent overshooting the destination.
        const remainingDistance =
            this.state === AI_STATE.CHASE
                ? distance - this.stoppingDistance
                : distance;

        const movementTime = Math.min(
            deltaTime,
            remainingDistance / this.tank.speed
        );

        const moved = tryMove(
            dx,
            dy,
            movementTime
        );

        if (!moved) {
            this.beginAvoidance(
                dx,
                dy,
                deltaTime,
                tryMove
            );
        }
    }

    beginAvoidance(dx, dy, deltaTime, tryMove) {
        const candidates = [
            { x: -dy, y: dx },
            { x: dy, y: -dx },
            { x: -dx, y: -dy }
        ];

        for (const direction of candidates) {

            const moved = tryMove(
                direction.x,
                direction.y,
                deltaTime
            );

            if (moved) {
                this.resumeState = this.state;
                this.state = AI_STATE.AVOID;

                this.avoidDirection = direction;
                this.avoidTime = 0.65;

                return;
            }
        }
    }
}