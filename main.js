import kaboom from "./libs/kaboom.mjs"
import { Player } from "./entities/player.js"
import { attachCamera } from "./utils/Camera.js"
import { Level } from "./utils/Level.js"
import { uiManager } from "./utils/UIManager.js"
import { load } from "./utils/loader.js"
import { level1Config } from "./content/level1/config.js"
import { level1Layout, level1Mappings } from "./content/level1/level1Layout.js"
import { level2Config } from "./content/level2/config.js"
import { level2Layout, level2Mappings } from "./content/level2/level2Layout.js"
import { level3Config } from "./content/level3/config.js"
import { level3Layout, level3Mappings } from "./content/level3/level3Layout.js"
import { Projectiles } from "./entities/Projectiles.js"
import { Coyotes } from "./entities/Coyotes.js"
import { Traps } from "./entities/Traps.js"
import { Boulders } from "./entities/Boulders.js"
import { Vultures } from "./entities/Vultures.js"
import { soundManager } from "./utils/SoundManager.js"
import { AxeMobs } from "./entities/AxeMobs.js"


let startTime = 0;
let endTime = 0;

kaboom({
    width: 1280,
    height: 720,
    letterbox: true,
})

function formatTime(seconds) {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    const hh = hrs.toString().padStart(2, '0');
    const mm = mins.toString().padStart(2, '0');
    const ss = secs.toString().padStart(2, '0');

    return `${hh}:${mm}:${ss}`;
}


load.fonts()
load.sounds()
load.assets()

const scenes = {
    menu: () => {
        startTime = 0;
        uiManager.displayMainMenu()    
    },   
    mainmenu: () => {
        uiManager.displayMainMenu()
    },
    controls: () => {
        uiManager.displayControlsMenu()
    },
    1: () => {

        setGravity(1400)
        if (!startTime) {
    startTime = Date.now();
}


        const level1 = new Level()
        level1.drawBackground("desert-background")
        level1.drawMapLayout(level1Layout, level1Mappings)

        const player = new Player(level1Config.playerStartPosX, level1Config.playerStartPosY, level1Config.playerSpeed, level1Config.jumpForce, level1Config.nbLives, 1, false)
        
        player.enablePassthrough()
        player.enableCoinPickup()
        player.enableMobVunerability()
        player.update()
        window.player = player

        soundManager.addSound("first", {
            volume: 0.02,
            loop: true,
            })
        soundManager.play("first")

        const axeMobs = new AxeMobs(
            level1Config.axeMobPositions.map(posFn => posFn()),
            level1Config.axeMobType
        );

        const coyotes = new Coyotes(
            level1Config.coyotPositions.map((coyotPos) => coyotPos()),
            level1Config.coyotRange,
            level1Config.coyotVelocities,
            level1Config.coyotType
          )
          coyotes.setMovementPattern()
          coyotes.enablePassthrough()            

        
        const wasp = new Projectiles(
            level1Config.waspPositions.map(fishPos => fishPos()),
            level1Config.waspRange,
            "wasp"
        )
        wasp.setMovementPattern()


        attachCamera(player.gameObj, 0, 200)

        uiManager.displayCoinCount()
        player.updateCoinCount(uiManager.coinCountUI)

        uiManager.displayLivesCount()
        player.updateLivesCount(uiManager.livesCountUI)

    },
    2: () => {
        setGravity(1400)
        if (!startTime) {
    startTime = Date.now();
}


        const level2 = new Level()
        level2.drawBackground("town-background")
        level2.drawMapLayout(level2Layout, level2Mappings)

        const player = new Player(
            level2Config.playerStartPosX,
            level2Config.playerStartPosY,
            level2Config.playerSpeed,
            level2Config.jumpForce,
            level2Config.nbLives,
            2,
            false
        )
        
        player.enablePassthrough()
        player.enableCoinPickup()
        player.enableMobVunerability()
        player.update()
        window.player = player

        const coyotes = new Coyotes(
            level2Config.coyotPositions.map((coyotPos) => coyotPos()),
            level2Config.coyotRange,
            level2Config.coyotVelocities,
            level2Config.coyotType
          )
        coyotes.setMovementPattern()
        coyotes.enablePassthrough()

        const axeMobs = new AxeMobs(
            level2Config.axeMobPositions.map(posFn => posFn()),
            level2Config.axeMobType
        );

        const ghost = new Projectiles(
            level2Config.ghostPositions.map(ghostPos => ghostPos()),
            level2Config.ghostRange,
            "ghost"
        )
        ghost.setMovementPattern()

        const traps = new Traps(level2Config.trapsPositions.map(trapPos => trapPos()), level2Config.trapsSwingDurations)
        traps.setMovementPattern()

        const boulders = new Boulders (
            level2Config.boulderPositions.map(boulderPos => boulderPos()),
            level2Config.boulderRanges
        )
        boulders.setMovementPattern()

        attachCamera(player.gameObj, 0, 200)

        uiManager.displayCoinCount()
        player.updateCoinCount(uiManager.coinCountUI)

        uiManager.displayLivesCount()
        player.updateLivesCount(uiManager.livesCountUI)


    },
    3: () => {

        setGravity(1400)
        if (!startTime) {
    startTime = Date.now();
}

        const level3 = new Level()
        level3.drawBackground("canyon-background")
        level3.drawMapLayout(level3Layout, level3Mappings)

        const player = new Player(
            level3Config.playerStartPosX,
            level3Config.playerStartPosY,
            level3Config.playerSpeed,
            level3Config.jumpForce,
            level3Config.nbLives,
            3,
            true
        )
        
        player.enablePassthrough()
        player.enableCoinPickup()
        player.enableMobVunerability()
        player.update()
        window.player = player

        const vultures = new Vultures(
            level3Config.vulturePositions.map(vulturePos => vulturePos()),
            level3Config.vultureRanges
        )

        vultures.setMovementPatern()

        const ghost = new Projectiles(
            level3Config.ghostPositions.map(ghostPos => ghostPos()),
            level3Config.ghostRange,
            "ghost-2"
        )
        ghost.setMovementPattern()

        const axeMobs = new AxeMobs(
            level3Config.axeMobPositions.map(posFn => posFn()),
            level3Config.axeMobType
        );

        attachCamera(player.gameObj, 0, 200)
        level3.drawWaves("clouds", "wave")

        uiManager.displayCoinCount()
        player.updateCoinCount(uiManager.coinCountUI)

        uiManager.displayLivesCount()
        player.updateLivesCount(uiManager.livesCountUI)

    },
    gameover: () => {
        uiManager.displayGameOverScreen()
    },
    
end: () => {
    const endTime = Date.now();
    const duration = startTime ? Math.floor((endTime - startTime) / 1000) : 0;

    uiManager.displayEndGameScreen(duration);
}
}

for (const key in scenes) {
    scene(key, scenes[key])
}


go("menu")