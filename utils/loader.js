export const load = {
    fonts: () => {
        loadFont("Pixel", "./assets/Pixel_Emulator.otf")
    },
    assets: () => {
        loadSprite("up", "./assets/Arrow_Up_Key_Dark.png")
        loadSprite("down", "./assets/Arrow_Down_Key_Dark.png")
        loadSprite("left", "./assets/Arrow_Left_Key_Dark.png")
        loadSprite("right", "./assets/Arrow_Right_Key_Dark.png")
        loadSprite("space", "./assets/Space_Key_Dark.png")
        
        loadSprite("desert-background", "./assets/desert-background.png")
        loadSprite("town-background", "./assets/Town_Background.png")
        loadSprite("logo", "./assets/Logo.png")
        loadSprite("bridge", "./assets/Bridge.png")
        loadSprite("coin", "./assets/Coin.png")
        loadSprite("coin-icon", "./assets/Coins_Ui.png")
        loadSprite("heart-icon", "./assets/Heart_UI.png")
        loadSprite("desert-tileset", "./assets/Desert_Tileset.png", {
            sliceX: 3,
            sliceY: 4,
            anims: {
                tm: 1,
                tr: 2,
                ml: 3,
                mm: 4,
                mr: 5,
                bl: 6,
                bm: 7,
                br: 8
            }
        })
        loadSprite("desert-oneway-tileset", "./assets/Desert_Oneway.png", {
            sliceX: 3,
            sliceY: 4,
            anims: {
              tl: 0,
              tm: 1,
              tr: 2,
              ml: 3,
              mm: 4,
              mr: 5,
              bl: 6,
              bm: 7,
              br: 8,
            },
          })

          loadSprite("town-tileset", "./assets/Town_Tileset.png", {
            sliceX: 3,
            sliceY: 4,
            anims: {
                tm: 1,
                tr: 2,
                ml: 3,
                mm: 4,
                mr: 5,
                bl: 6,
                bm: 7,
                br: 8
            }
        })
        loadSprite("town-oneway-tileset", "./assets/Town_Oneway.png", {
            sliceX: 3,
            sliceY: 4,
            anims: {
              tl: 0,
              tm: 1,
              tr: 2,
              ml: 3,
              mm: 4,
              mr: 5,
              bl: 6,
              bm: 7,
              br: 8,
            },
          })

          loadSprite("canyon-tileset", "./assets/Canyon_Rock_Tileset.png", {
            sliceX: 3,
            sliceY: 4,
            anims: {
                tm: 1,
                tr: 2,
                ml: 3,
                mm: 4,
                mr: 5,
                bl: 6,
                bm: 7,
                br: 8
            }
        })
        loadSprite("canyon-oneway-tileset", "./assets/Canyon_Rock_Oneway.png", {
            sliceX: 3,
            sliceY: 4,
            anims: {
              tl: 0,
              tm: 1,
              tr: 2,
              ml: 3,
              mm: 4,
              mr: 5,
              bl: 6,
              bm: 7,
              br: 8,
            },
          })

          loadSprite("canyon-background", "./assets/Canyon_Background.png")
      

          loadSprite("wasp", "./assets/Stingray_1.png", {
            sliceX: 2,
            sliceY: 1,
            anims: {
              fly: { from: 0, to: 1, loop: true },
            },
          })

          loadSprite("ghost", "./assets/Ghost_1.png", {
            sliceX: 2,
            sliceY: 1,
            anims: {
              ghosti: { from: 0, to: 1, loop: true },
            },
          })

          loadSprite("ghost-2", "./assets/Ghost_2.png", {
            sliceX: 2,
            sliceY: 1,
            anims: {
              ghosti: { from: 0, to: 1, loop: true },
            },
          })

          loadSprite("clouds", "./assets/Clouds.png", {
            sliceX: 8,
            sliceY: 1,
            anims: {
              wave: {
                from: 0,
                to: 7,
                speed: 16,
                loop: true,
              }
            },
          })

          loadSprite("player", "./assets/Player.png", {
            sliceX: 4,
            sliceY: 6,
            anims: {
              idle: {
                from: 0,
                to: 3,
                loop: true,
              },
              run: {
                from: 4,
                to: 7,
                loop: true,
              },
              "jump-up": 8,
              "jump-down": 9,
            },
          }) 
          
          loadSprite("coyot-1", "./assets/Coyot_1.png", {
            sliceX: 3,
            sliceY: 1,
            anims: {
              crawl: { from: 0, to: 2, loop: true },
              idle: 0,
            },
          })
          loadSprite("coyot-2", "./assets/Coyot_2.png", {
            sliceX: 3,
            sliceY: 1,
            anims: {
              crawl: { from: 0, to: 2, loop: true },
              idle: 0,
            },
          })
          loadSprite("trap", "./assets/Boulder_Trap.png")
          loadSprite("boulder", "./assets/Boulder.png")
          loadSprite("vulture", "./assets/Vulture_1.png", {
            sliceX: 3,
            sliceY: 1,
            anims: {
              fly: {
              from: 0,
              to: 2,
              speed: 9,
              loop: true,
            },
          },
        })
        loadSprite("axeMob-1", "./assets/AxeMob.png", {
            sliceX: 3,
            anims: {
              idle: { from: 0, to: 2, loop: true, speed: 6 }
            },
          });
        loadSprite("axe-1", "./assets/Axe.png");
        loadSprite("axeMob-2", "./assets/AxeMob_2.png", {
            sliceX: 3,
            anims: {
              idle: { from: 0, to: 2, loop: true, speed: 6 }
            },
          });
        loadSprite("axe-2", "./assets/Stone.png");

          
    },
    sounds: () => {
        loadSound("confirm-ui", "./sounds/confirm-ui.wav")
        loadSound("jump", "./sounds/jump.wav")
        loadSound("hit", "./sounds/hit.wav")
        loadSound("coin", "./sounds/coin.wav")
        loadSound("first", "./sounds/Alex Mastronardi - Dusty Trails.mp3")
    }
}