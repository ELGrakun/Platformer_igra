export class Traps {
    constructor (positions, swingDurations) {
        this.swingDurations = swingDurations
        this.traps = []
        for (const position of positions) {
            this.traps.push(
                add([
                    sprite("trap"),
                    area({
                    shape: new Rect(vec2(0, 35), 20, 20),
                    collisionIgnore: ["coyotes", "ghost"],
                    }),
                    pos(position),
                    scale(4),
                    anchor(vec2(0, -0.75)),
                    state("swing-left", ["swing-left", "swing-right"]),
                    rotate(),
                    offscreen(),
                    "traps",
                ])
            )
        }
    }

    async swing(trap, targetAngle, swingDuration) {

        await tween(
            trap.angle,
            targetAngle,
            swingDuration,
            (val) => trap.angle = val,
            easings.easeInOutSine
        )
    }

    setMovementPattern() {
        for (const [index, trap] of this.traps.entries()) {
            const swingLeft = trap.onStateEnter("swing-left", async () => {
                await this.swing(trap, 90, this.swingDurations[index])
                trap.enterState("swing-right")
            })
                const swingRight = trap.onStateEnter("swing-right", async () => {
                await this.swing(trap, -90, this.swingDurations[index])
                trap.enterState("swing-left")
            })

            onSceneLeave(() => {
                swingLeft.cancel()
                swingRight.cancel()
            })
            
        }
    }
}