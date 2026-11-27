export const level1Config = {
    gravity: 1400,
    playerSpeed: 400,
    jumpForce: 650,
    nbLives: 3,
    playerStartPosX: 1500,
    playerStartPosY: 100,
    coyotPositions: [
        () => vec2(2400, 300),
        () => vec2(3000, 0),
        () => vec2(3400, 200),
        () => vec2(3900, 300),
        () => vec2(6005, 215),

    ],
    coyotRange: [250, 200, 180, 220, 300],
    coyotVelocities: [2, 1, 2, 1, 2],
    coyotType: 1,

    waspPositions: [
        () => vec2(2100, 600),
        () => vec2(2750, 650),
        //() => vec2(3095, 407),
        () => vec2(3700, 700),
        () => vec2(4200, 800),
        () => vec2(5000, 750),
        () => vec2(5400, 850),
        () => vec2(6005, 215),
        () => vec2(6520, 607),
    ],
    waspRange: [350, 400, 450, 450, 500, 600, 700, 750, 600],
    waspType: 1,
    axeMobPositions: [
        //() => vec2(4752, 407),
        //() => vec2(4495, 263),
    ],
    axeMobInterval: [1, 1],
    axeMobType: 1,
}