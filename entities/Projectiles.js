export class Projectiles {
    constructor(positions, range, type) {
        this.range = range
        this.type = type
        this.projectiles = []
        const animMap = {
          "wasp" : "fly",
          "ghost" : "ghosti",
          "ghost-2" : "ghosti"
        }
        for (const position of positions) {
          this.projectiles.push(
            add([
              sprite(type, { anim: animMap[type]}),
              area({ shape: new Rect(vec2(0), 12, 12) }),
              anchor("center"),
              pos(position),
              scale(4),
              rotate(type === "wasp" ? 0 : 0),
              state("launch", ["launch", "fall"]),
              offscreen(),
              type
            ])
          )
        }
      }
    setMovementPattern() {
      for (const[index, projectile] of this.projectiles.entries()) {
        const launch = projectile.onStateEnter("launch", async () => {
          if (this.type === "wasp") {
            projectile.flipX = false
          }
          if (this.type === "ghost")
          {
            projectile.flipY = false
          }
          await tween (
            projectile.pos.y,
            projectile.pos.y - this.range[index],
            2,
            (posY) => projectile.pos.y = posY,
            easings.easeOutSine
          )
          projectile.enterState("fall")
        })

        const fall = projectile.onStateEnter("fall", async () => {
          if (this.type === "wasp") {
            projectile.flipX = false
          }
          if (this.type === "ghost")
          {
            projectile.flipY = true
          }
          await tween (
            projectile.pos.y,
            projectile.pos.y + this.range[index],
            2,
            (posY) => projectile.pos.y = posY,
            easings.easeOutSine
          )
          projectile.enterState("launch")
        })

        onSceneLeave(() => {
          launch.cancel()
          fall.cancel()
        })
      }
    }
}