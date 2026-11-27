export class Vultures {
    constructor(positions, ranges) {
    this.ranges = ranges
    this.vultures = []
    for (const position of positions) {
      this.vultures.push(
        add([
          sprite("vulture", { anim: "fly" }),
          area({ shape: new Rect(vec2(0), 10, 10) }),
          anchor("center"),
          pos(position),
          scale(4),
          rotate(),
          state("fly-left", [
            "fly-left",
            "fly-right",
            "dive-attack-left",
            "dive-attack-right",
          ]),
          offscreen(),
          "vultures",
        ])
      )
    }
 }

 async fly(vulture, moveBy, duration) {
    await tween(
        vulture.pos.x,
        vulture.pos.x + moveBy,
        duration,
        (posX) => (vulture.pos.x = posX),
        easings.linear
    )
 }

 async dive(vulture, target, duration) {
    await tween (
        vulture.pos,
        target,
        duration,
        (pos) => (vulture.pos = pos),
        easings.easeInSine)
 }

 setMovementPatern() {
    for (const [index, vulture] of this.vultures.entries()) {
        const flyLeft = vulture.onStateEnter("fly-left", async () => {
            vulture.flipX = false
            await this.fly(vulture, -this.ranges[index], 0.5)
            vulture.enterState("dive-attack-left")
        })

        const flyRight = vulture.onStateEnter("fly-right", async () => {
            vulture.flipX = true
            await this.fly(vulture, this.ranges[index], 0.5)
            vulture.enterState("dive-attack-right")
        })

        const diveAttackLeft = vulture.onStateEnter("dive-attack-left", async() => {
            await this.dive(
                vulture, 
                vec2(
                    vulture.pos.x - this.ranges[index],
                    vulture.pos.y + this.ranges[index],
                ),
                0.5
            )
            await this.dive(
                vulture, 
                vec2(
                    vulture.pos.x - this.ranges[index],
                    vulture.pos.y - this.ranges[index],
                ),
                0.5
            )

            vulture.enterState("fly-right")
        })

        const diveAttackRight = vulture.onStateEnter("dive-attack-right", async() => {
            await this.dive(
                vulture, 
                vec2(
                    vulture.pos.x + this.ranges[index],
                    vulture.pos.y + this.ranges[index],
                ),
                0.5
            )
            await this.dive(
                vulture, 
                vec2(
                    vulture.pos.x + this.ranges[index],
                    vulture.pos.y - this.ranges[index],
                ),
                0.5
            )

            vulture.enterState("fly-left")
        })
        onSceneLeave(() => {
            flyLeft.cancel()
            flyRight.cancel()
            diveAttackLeft.cancel()
            diveAttackRight.cancel()
        })

    }
 }

}