import { spawnAxe } from "./Axe.js";

export class AxeMobs {
    constructor(positions, type, interval = 2.5) {
        this.mobs = [];
        this.interval = interval;
        this.type = type;

        for (const position of positions) {
            const mob = add([
                sprite(`axeMob-${type}`, { anim: "idle" }),
                area({ shape: new Rect(vec2(0), 10, 10) }),
                anchor("center"),
                pos(position),
                scale(4),
                rotate(),
                body(),
                offscreen(),
                "axeMob",
            ]);
            this.mobs.push(mob);

            let timer = 0;
            mob.onUpdate(() => {
                let direction = -1;
                if (window.player && window.player.gameObj) {
                    if (window.player.gameObj.pos.x > mob.pos.x) {
                        mob.flipX = true;
                        direction = 1;
                    } else {
                        mob.flipX = false;
                        direction = -1;
                    }
                }

                timer += dt();
                if (timer >= this.interval) {
                    spawnAxe(mob.pos, direction, this.type);
                    timer = 0;
                }
            });
        }
    }
}