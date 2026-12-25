const TILE_SIZE = 40;

const LEVEL_MAP = [
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0],
    [0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0],
    [0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
];

class Wall {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.width = size;
        this.height = size;
    }

    getBounds() {
        return {
            left: this.x,
            right: this.x + this.width,
            top: this.y,
            bottom: this.y + this.height
        };
    }

    render(ctx) {
        ctx.fillStyle = "#79604c";

        ctx.fillRect(
            this.x,
            this.y,
            this.width,
            this.height
        );

        ctx.strokeStyle = "#493b30";

        ctx.strokeRect(
            this.x + 0.5,
            this.y + 0.5,
            this.width - 1,
            this.height - 1
        );

        // Decorative brick lines.
        ctx.strokeStyle = "#ac8b6d";

        ctx.beginPath();

        ctx.moveTo(this.x, this.y + 20);
        ctx.lineTo(this.x + this.width, this.y + 20);

        ctx.moveTo(this.x + 20, this.y);
        ctx.lineTo(this.x + 20, this.y + 20);

        ctx.moveTo(this.x + 12, this.y + 20);
        ctx.lineTo(this.x + 12, this.y + this.height);

        ctx.stroke();
    }
}

function buildWalls(map, tileSize) {
    const walls = [];

    for (let row = 0; row < map.length; row++) {

        for (
            let column = 0;
            column < map[row].length;
            column++
        ) {

            if (map[row][column] === 1) {
                const x = column * tileSize;
                const y = row * tileSize;

                walls.push(
                    new Wall(x, y, tileSize)
                );
            }
        }
    }

    return walls;
}