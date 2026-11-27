export class Coyotes {
    constructor(positions, range, velocities, type) {
        this.range = range
        this.velocities = velocities
        this.coyotes = []
        for (const position of positions) {
          this.coyotes.push(
            add([
              sprite(`coyot-${type}`, { anim: "crawl" }),
              pos(position),
              area({
                shape: new Rect(vec2(0, 4.5), 25 , 15),
                collisionIgnore: ["coyotes"],
              }),
              anchor("center"),
              body(),
              scale(4),
              state("idle", ["idle", "crawl-left", "crawl-right"]),
              offscreen(),
              "coyotes",
            ])
          )
        }
      }
    
      async crawl(coyot, moveBy, duration) {
        if (coyot.currAnim !== "crawl") coyot.play("crawl")
    
        await tween(
          coyot.pos.x,
          coyot.pos.x + moveBy,
          duration,
          (posX) => (coyot.pos.x = posX),
          easings.easeOutSine
        )
      }
    
      setMovementPattern() {
        for (const [index, coyot] of this.coyotes.entries()) {
          const idle = coyot.onStateEnter("idle", async (previousState) => {
            if (coyot.currAnim !== "idle") coyot.play("idle")
    
            await new Promise((resolve) => {
              setTimeout(() => resolve(), 1000)
            })
    
            if (previousState === "crawl-left") {
              coyot.enterState("crawl-right")
            } else {
              coyot.jump()
    
              coyot.enterState("crawl-left")
            }
          })
    
          const crawlLeft = coyot.onStateEnter("crawl-left", async () => {
            coyot.flipX = false
    
            await this.crawl(
              coyot,
              -this.range[index],
              this.velocities[index]
            )
            coyot.enterState("idle", "crawl-left")
          })
    
          const crawlRight = coyot.onStateEnter("crawl-right", async () => {
            coyot.flipX = true
    
            await this.crawl(coyot, this.range[index], this.velocities[index])
            coyot.enterState("idle", "crawl-right")
          })
    
          onSceneLeave(() => {
            idle.cancel()
            crawlLeft.cancel()
            crawlRight.cancel()
          })
        }
      }
  
      enablePassthrough() {
          for (const coyot of this.coyotes) {
            coyot.onBeforePhysicsResolve((collision) => {
              if (collision.target.is("passthrough") && coyot.isJumping()) {
                collision.preventResolution()
              }
            })
          }
      }
  }
