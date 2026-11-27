export function spawnAxe(position, direction = -1, type = 1) {
    const axe = add([
        sprite(`axe-${type}`),
        pos(position),
        area(),
        anchor("center"),
        move(direction === -1 ? LEFT : RIGHT, 400),
        rotate(),
        offscreen({ destroy: true }),
        "axe"
    ]);

    axe.onUpdate(() => {
        axe.angle += 10;
    });
}