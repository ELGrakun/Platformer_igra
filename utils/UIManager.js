import { soundManager } from "./SoundManager.js"

function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
}

class UIManager {

    displayLivesCount(player) {
        this.livesCountUI = add([
            text("", {
                font: "Pixel",
                size: 50   
            }),
            fixed(),
            pos(70, 10)
        ])

        this.livesCountUI.add([
            sprite("heart-icon"),
            pos(-60, -5),
            scale(3),
            fixed()
        ])
    }

    displayCoinCount(player) {
        this.coinCountUI = add([
            text("", {
                font: "Pixel",
                size: 50
            }),
            {
                fullCoinCount: get("coin", { recursive: true }).length
            },
            fixed(),
            pos(70, 70)
        ])

        this.coinCountUI.add([
            sprite("coin-icon"),
            pos(-60, 0),
            scale(3),
            fixed()
        ])
    }

    displayBlinkingUIMessage(content, position){
        const message = add([
            text(content, {
                size: 24,
                font: "Pixel"
            }),
            area(),
            anchor("center"),
            pos(position),
            opacity(),
            state("flash-up", ["flash-up", "flash-down"])
        ])

        message.onStateEnter("flash-up", async () => {
            await tween(
                message.opacity,
                0,
                0.5,
                (nextOpacityValue) => message.opacity = nextOpacityValue,
                easings.linear
            )
            message.enterState("flash-down")
        })

        message.onStateEnter("flash-down", async () => {
            await tween(
                message.opacity,
                1,
                0.5,
                (nextOpacityValue) => message.opacity = nextOpacityValue,
                easings.linear
            )
            message.enterState("flash-up")
        })
    }

    displayMainMenu() {
    add([
        sprite("desert-background"),
        scale(0.9)
    ]);
    add([
        sprite("logo"),
        area(),
        anchor("center"),
        pos(center().x, center().y - 200),
        scale(0.5)
    ]);

    // Start
    const startBtn = add([
        rect(240, 60, { radius: 12 }),
        pos(center().x, center().y + 120),
        anchor("center"),
        color(0, 180, 0),
        area(),
        "menu-btn"
    ]);
    add([
        text("Start", { size: 32, font: "Pixel" }),
        pos(center().x, center().y + 120),
        anchor("center"),
        color(0, 0, 0),
        "menu-btn"
    ]);
    startBtn.onClick(() => {
        play("confirm-ui");
        go("controls");
    });


    // Highscor
    const highscoreBtn = add([
        rect(240, 60, { radius: 12 }),
        pos(center().x, center().y + 210),
        anchor("center"),
        color(200, 120, 0),
        area(),
        "menu-btn"
    ]);
    add([
        text("Highscore", { size: 32, font: "Pixel" }),
        pos(center().x, center().y + 210),
        anchor("center"),
        color(0, 0, 0),
        "menu-btn"
    ]);
    highscoreBtn.onClick(() => {
        play("confirm-ui");
        this.displayHighscoreScreen();
    });
    }   

    displayControlsMenu() {
        add([
            sprite("desert-background"),
            scale(0.9)
        ])
        add([
            text("Controls", {
                font: "Pixel",
                size: 50
            }),
            area(),
            anchor("center"),
            pos(center().x, center().y - 200),            
        ])
        //parent
        const controlPrompts = add([
            pos(center().x + 30, center().y)
        ])

        //children
        controlPrompts.add([
            sprite("up"),
            pos(0, -80)
        ])
        controlPrompts.add([
            sprite("down")
        ])
        controlPrompts.add([
            sprite("left"),
            pos(-80, 0)
        ])
        controlPrompts.add([
            sprite("right"),
            pos(80, 0)
        ])
        controlPrompts.add([
            sprite("space"),
            pos(-200, 0)
        ])

        controlPrompts.add([ text("Jump", {font: "Pixel", size: 32}),
            pos(-190, 100)        
        ])

        controlPrompts.add([ text("Move", {font: "Pixel", size: 32}),
            pos(10, 100)        
        ])
        this.displayBlinkingUIMessage(
            "Press [ Enter ] to Start Game",
            vec2(center().x, center().y + 300)
        )

        onKeyPress("enter", () => {
            play("confirm-ui", { speed: 1.5 })
            go(1)
        })
    }
    displayGameOverScreen() {
    soundManager.pauseAllSounds()
    add([rect(1280, 720), color(0, 0, 0)])
    add([
      text("Game Over!", { size: 50, font: "Pixel" }),
      area(),
      anchor("center"),
      pos(center()),
    ])

    this.displayBlinkingUIMessage(
      "Press [ Enter ] to Start Game",
      vec2(center().x, center().y + 100)
    )

    onKeyPress("enter", () => {
      play("confirm-ui")
      go(1)
    })
  }

displayEndGameScreen(scoreInSeconds) {
    soundManager.pauseAllSounds();
    add([rect(1280, 720), color(0, 0, 0)]);
    add([
      text("You Won! Thanks for Playing.", { size: 50, font: "Pixel" }),
      area(),
      anchor("center"),
      pos(center().x, center().y - 150),
    ]);

    this.displayBlinkingUIMessage(
      "Unesi svoje ime i pritisni [ Enter ]",
      vec2(center().x, center().y + 100)
    );

    const nameText = add([
      text("", { size: 40, font: "Pixel" }),
      pos(center().x - 150, center().y),
      color(255, 255, 255),
    ]);

    let playerName = "";

    onKeyPress((k) => {
      if (k === "enter") {
        if (playerName.length === 0) return; // ne šalji prazno ime

        //backend
        fetch('http://localhost:3001/api/highscore', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: playerName,
            time: scoreInSeconds,
            score: scoreInSeconds
          })
        });

        play("confirm-ui");
        go("menu");
      }
      else if (k === "backspace") {
        playerName = playerName.slice(0, -1);
        nameText.text = playerName;
      }
      else if (/^[a-zA-Z0-9 ]$/.test(k) && playerName.length < 15) {
        playerName += k;
        nameText.text = playerName;
      }
    });
}
displayOptionsMenu() {

    destroyAll("options-ui");

    add([
        text("Opcije", { size: 48, font: "Pixel" }),
        pos(center().x, 180),
        anchor("center"),
        color(255, 255, 0),
        "options-ui"
    ]);

    const brightnessKnob = add([
        rect(20, 40, { radius: 6 }),
        pos(center().x - 150 + brightness * 300, 410), 
        color(200, 200, 0),
        area(),
        "options-ui",
        { dragging: false }
    ]);
    brightnessKnob.onUpdate(() => {
        if (brightnessKnob.dragging) {
            let mouseX = mousePos().x;
            mouseX = clamp(mouseX, center().x - 150, center().x + 150);
            brightnessKnob.pos.x = mouseX;
            brightness = (mouseX - (center().x - 150)) / 300;
            window.gameBrightness = brightness;
            brightnessText.text = `Brightness: ${Math.round(brightness * 100)}%`;
            if (!window.brightnessOverlay) {
                window.brightnessOverlay = add([
                    rect(width(), height()),
                    pos(0, 0),
                    color(0, 0, 0),
                    opacity(1 - brightness),
                    fixed(),
                    z(1000),
                    "options-ui",
                    "brightness-overlay"
                ]);
            } else {
                window.brightnessOverlay.opacity = 1 - brightness;
            }
        }
    });
    brightnessKnob.onClick(() => { brightnessKnob.dragging = true; });
    onMouseRelease(() => { brightnessKnob.dragging = false; });


    const backBtn = add([
        rect(200, 50, { radius: 10 }),
        pos(center().x, 520),
        anchor("center"),
        color(120, 120, 120),
        area(),
        "options-ui"
    ]);
    add([
        text("Natrag", { size: 28, font: "Pixel" }),
        pos(center().x, 520),
        anchor("center"),
        color(0, 0, 0),
        "options-ui"
    ]);
    backBtn.onClick(() => {
        destroyAll("options-ui");
        if (window.brightnessOverlay) window.brightnessOverlay.opacity = 0;
        go("mainmenu");
    });
  }
  displayHighscoreScreen() {
    destroyAll("highscore-ui");
    destroyAll("menu-btn");

    add([
        text("Highscores", { size: 48, font: "Pixel" }),
        pos(center().x, 120),
        anchor("center"),
        color(255, 255, 0),
        "highscore-ui"
    ]);


    const loadingText = add([
        text("Učitavanje...", { size: 32, font: "Pixel" }),
        pos(center().x, 200),
        anchor("center"),
        color(255, 255, 255),
        "highscore-ui"
    ]);

    fetch("http://localhost:3001/api/highscores")
        .then(res => res.json())
        .then(highscores => {
            destroy(loadingText);
            if (!highscores.length) {
                add([
                    text("Nema rezultata.", { size: 32, font: "Pixel" }),
                    pos(center().x, 220),
                    anchor("center"),
                    color(255, 255, 255),
                    "highscore-ui"
                ]);
            } else {
                highscores.forEach((hs, i) => {
                    console.log("Highscore", i, hs.name, "score(ms):", hs.score, "score(s):", Math.floor(hs.score / 1000));
                    add([
                        text(`${i + 1}. ${hs.name} - ${this.formatTime(hs.score)}`, { size: 32, font: "Pixel" }),
                        pos(center().x, 200 + i * 40),
                        anchor("center"),
                        color(255, 255, 255),
                        "highscore-ui"
                    ]);
                });
            }
        })
        .catch(() => {
            destroy(loadingText);
            add([
                text("Greška pri dohvaćanju highscoreova.", { size: 32, font: "Pixel" }),
                pos(center().x, 220),
                anchor("center"),
                color(255, 0, 0),
                "highscore-ui"
            ]);
        });

    const backBtn = add([
        rect(200, 50, { radius: 10 }),
        pos(center().x, 500),
        anchor("center"),
        color(120, 120, 120),
        area(),
        "highscore-ui"
    ]);
    add([
        text("Natrag", { size: 28, font: "Pixel" }),
        pos(center().x, 500),
        anchor("center"),
        color(0, 0, 0),
        "highscore-ui"
    ]);
    backBtn.onClick(() => {
        destroyAll("highscore-ui");
        this.displayMainMenu();
    });
}
displayNameEntryScreen(scoreInSeconds) {
    destroyAll();
    soundManager.pauseAllSounds();

    add([
        rect(width(), height()),
        color(0, 0, 0),
        opacity(0.8),
        z(10)
    ]);

    add([
        text("Unesi svoje ime:", { size: 40, font: "Pixel" }),
        pos(center().x, center().y - 100),
        anchor("center"),
        color(255, 255, 255),
        z(11)
    ]);

    let playerName = "";

    const nameDisplay = add([
        text(playerName || "_", { size: 32, font: "Pixel" }),
        pos(center().x, center().y),
        anchor("center"),
        color(255, 255, 0),
        z(11)
    ]);

    onCharInput((ch) => {
        if (playerName.length < 15) {
            playerName += ch;
            nameDisplay.text = playerName || "_";
        }
    });

    onKeyPress("backspace", () => {
        playerName = playerName.slice(0, -1);
        nameDisplay.text = playerName || "_";
    });

    onKeyPress("enter", () => {
        if (playerName.trim().length === 0) return;

        //backend
        fetch("http://localhost:3001/api/highscores", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: playerName.trim(),
                score: scoreInSeconds
            })
        })
        .then(() => {
            play("confirm-ui");
            go("mainmenu");
        })
        .catch(() => {
            add([
                text("Greška pri slanju.", { size: 24, font: "Pixel" }),
                pos(center().x, center().y + 100),
                anchor("center"),
                color(255, 0, 0),
                z(11)
            ]);
        });
    });
}

formatTime(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
} 
    
}


export const uiManager = new UIManager()