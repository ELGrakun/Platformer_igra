export class Boulders {
    constructor(positions, ranges) {
    this.positions = positions
    this.ranges = ranges
    this.boulders = []
    for (const position of this.positions) {
      this.boulders.push(
        add([
          sprite("boulder"),
          area(),
          anchor("center"),
          pos(position),
          scale(4),
          rotate(),
          state("rotate-left", ["rotate-left", "rotate-right"]),
          offscreen(),
          "boulders",
        ])
      )
    }   
  }

  async moveAndRotate(boulder, moveBy) {
        await Promise.all([
          tween(
            boulder.pos.x,
            boulder.pos.x + moveBy,
            1,
            (posX) => (boulder.pos.x = posX),
            easings.linear
            ),
          tween(
            boulder.angle,
            360,
            2,
            (currAngle) => (boulder.angle = currAngle),
            easings.linear
            ),
        ])
    }

  setMovementPattern() {
        for (const [index, boulder] of this.boulders.entries()) {
      const rotateLeft = boulder.onStateEnter("rotate-left", async () => {
        await this.moveAndRotate(boulder, -this.ranges[index])

        boulder.angle = 0
        boulder.enterState("rotate-right")
      })

      const rotateRight = boulder.onStateEnter("rotate-right", async () => {
        await this.moveAndRotate(boulder, this.ranges[index])

        boulder.angle = 0
        boulder.enterState("rotate-left")
      })

      onSceneLeave(() => {
        rotateRight.cancel()
        rotateLeft.cancel()
      })
    }
  }
}