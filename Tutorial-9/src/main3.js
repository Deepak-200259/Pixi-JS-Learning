import {
  Application,
  Sprite,
  Assets,
  Container,
  AnimatedSprite,
  Spritesheet,
} from "pixi.js";
import { initDevtools } from "@pixi/devtools";
import gsap from "gsap";
import nipplejs from "nipplejs";

(async () => {
  const app = new Application();
  await app.init({
    resizeTo: window,
    // backgroundAlpha: 1,
    // backgroundColor: 0x000000,
    antialias: true,
  });

  initDevtools({ app: app });
  app.canvas.style.position = "absolute";
  document.body.appendChild(app.canvas);

  // --- World container (acts like the "camera world") ---
  const world = new Container();
  app.stage.addChild(world);

  const mapData = await fetch("./map.json");
  const map = await mapData.json();
  console.log(map);

  // GRID SETTINGS
  const gridWidth = map.width;
  const gridHeight = map.height;
  const tileWidth = 128;
  const tileHeight = 128 / 2;

  const totalWidth = (gridWidth + gridHeight) * (tileWidth / 2);
  const totalHeight = (gridWidth + gridHeight) * (tileHeight / 2);
  const offsetX = -(totalWidth / 2);
  const offsetY = -(totalHeight / 2);

  const tiles = [];
  const floorTileTexture = await Assets.load("./images/tile.png");

  // --- Create Grid ---
  //   for (let i = 0; i < gridWidth; i++) {
  //     tiles[i] = [];
  //     for (let j = 0; j < gridHeight; j++) {
  //       const sprite = new Sprite(floorTileTexture);

  //       sprite.width = tileWidth;
  //       sprite.height = tileHeight;

  //       const isoX = (i - j) * (tileWidth / 2);
  //       const isoY = (i + j) * (tileHeight / 2 - 4);

  //       sprite.x = offsetX + isoX;
  //       sprite.y = offsetY + isoY;

  //       world.addChild(sprite);
  //       tiles[i][j] = sprite;
  //     }
  //   }
  let isMade = false;
  map.grid.forEach((row) => {
    const { type } = row;
    const { x: i, z: j } = row.position;
    tiles[i] = [];
    if (type === "grass") {
      const sprite = new Sprite(floorTileTexture);
      sprite.width = tileWidth;
      sprite.height = tileHeight;
      const isoX = (i - j) * (tileWidth / 2);
      const isoY = (i + j) * (tileHeight / 2 - 4);
      sprite.x = offsetX + isoX;
      sprite.y = offsetY + isoY;
      if (!isMade) {
        isMade = true;
        world.addChild(sprite);
      }
      tiles[i][j] = sprite;
    }
  });
  // --- Load Sprite Sheets ---
  const southEastSpriteAtlas = {
    frames: {
      idle1: {
        frame: { x: 0, y: 0, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
      idle2: {
        frame: { x: 256, y: 0, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
      idle3: {
        frame: { x: 512, y: 0, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
      idle4: {
        frame: { x: 768, y: 0, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
      idle5: {
        frame: { x: 1024, y: 0, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
      idle6: {
        frame: { x: 1280, y: 0, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
      idle7: {
        frame: { x: 0, y: 256, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
      idle8: {
        frame: { x: 256, y: 256, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
      idle9: {
        frame: { x: 512, y: 256, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
      idle10: {
        frame: { x: 768, y: 256, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
      idle11: {
        frame: { x: 1024, y: 256, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
      idle12: {
        frame: { x: 1280, y: 256, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
      idle13: {
        frame: { x: 0, y: 512, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
      idle14: {
        frame: { x: 256, y: 512, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
      idle15: {
        frame: { x: 512, y: 512, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
      idle16: {
        frame: { x: 768, y: 512, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
      idle17: {
        frame: { x: 1024, y: 512, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
      idle18: {
        frame: { x: 1280, y: 512, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
      idle19: {
        frame: { x: 0, y: 768, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
      idle20: {
        frame: { x: 256, y: 768, width: 256, height: 256 },
        sourceSize: { w: 256, h: 256 },
        spriteSourceSize: { x: 0, h: 0, w: 256, h: 256 },
      },
    },
    meta: {
      image: "./images/Fox/Idle/sw.png",
      size: { w: 1536, h: 1024 },
    },
    animations: {
      idle: [
        "idle1",
        "idle2",
        "idle3",
        "idle4",
        "idle5",
        "idle6",
        "idle7",
        "idle8",
        "idle9",
        "idle10",
        "idle11",
        "idle12",
        "idle13",
        "idle14",
        "idle15",
        "idle16",
        "idle17",
        "idle18",
        "idle19",
        "idle20",
      ],
    },
  };
  const texture = await Assets.load(southEastSpriteAtlas.meta.image);
  const southEastSpriteSheet = new Spritesheet(texture, southEastSpriteAtlas);
  await southEastSpriteSheet.parse();
  const animatedSprite = new AnimatedSprite(
    southEastSpriteAtlas.animations.idle
  );
  animatedSprite.width = 256;
  animatedSprite.height = 256;
  animatedSprite.animationSpeed = 0.5;

  // --- Load player sprites ---
  //   const man_north_east = await Assets.load("./images/man-ne.png");
  //   const man_north_west = await Assets.load("./images/man-nw.png");
  //   const man_south_east = await Assets.load("./images/man-se.png");
  //   const man_south_west = await Assets.load("./images/man-sw.png");

  // --- Create player ---
  //   const man = new Sprite(man_north_east);
  //   man.width = 128;
  //   man.height = 178;
  //   man.anchor.set(0.35, 0.75);
  //   world.addChild(man);

  let currentPosition = { x: 0, y: 0 };

  function gridToIso(i, j) {
    const isoX = (i - j) * (tileWidth / 2);
    const isoY = (i + j) * (tileHeight / 2 - 4);
    return { x: offsetX + isoX, y: offsetY + isoY };
  }

  function placePlayer() {
    const isoPos = gridToIso(currentPosition.x, currentPosition.y);
    // man.x = isoPos.x + man.width / 2 + 4;
    // man.y = isoPos.y + 8;
    // animatedSprite.x = isoPos.x + animatedSprite.width / 2 + 4;
    // animatedSprite.y = isoPos.y + 8;
  }
  placePlayer();

  // --- Center camera on player ---
  function updateCamera() {
    gsap.to(world, {
      x: app.renderer.width / 2 - animatedSprite.x,
      y: app.renderer.height / 2 - animatedSprite.y,
      duration: 0.3,
    });
  }
  updateCamera();

  // --- Shared movement function ---
  function movePlayer(dx, dy) {
    if (dx === 0 && dy === 0) return;

    currentPosition.x += dx;
    currentPosition.y += dy;

    // Clamp inside grid
    currentPosition.x = Math.max(0, Math.min(gridWidth - 1, currentPosition.x));
    currentPosition.y = Math.max(
      0,
      Math.min(gridHeight - 1, currentPosition.y)
    );

    // --- Choose texture based on direction ---
    if (dx === -1 && dy === -1) {
      man.texture = man_north_west; // ↖
    } else if (dx === 1 && dy === -1) {
      man.texture = man_north_east; // ↗
    } else if (dx === -1 && dy === 1) {
      man.texture = man_south_west; // ↙
    } else if (dx === 1 && dy === 1) {
      man.texture = man_south_east; // ↘
    } else if (dx === -1) {
      man.texture = man_north_west; // ←
    } else if (dx === 1) {
      man.texture = man_south_east; // →
    } else if (dy === -1) {
      man.texture = man_north_east; // ↑
    } else if (dy === 1) {
      man.texture = man_south_west; // ↓
    }

    // --- Tween movement ---
    const isoPos = gridToIso(currentPosition.x, currentPosition.y);
    gsap.to(man, {
      x: isoPos.x + man.width / 2 + 4,
      y: isoPos.y + 8,
      duration: 0.3,
      onUpdate: updateCamera,
      onComplete: updateCamera,
    });
  }

  // ======================================================
  // 🚀 KEYBOARD SUPPORT
  // ======================================================
  const keysDown = {};

  window.addEventListener("keydown", (e) => {
    keysDown[e.key] = true;
    handleKeyboardMove();
  });

  window.addEventListener("keyup", (e) => {
    keysDown[e.key] = false;
  });

  function handleKeyboardMove() {
    let dx = 0;
    let dy = 0;

    if (keysDown["ArrowUp"]) {
      dx -= 1;
      //   dy -= 1; // isometric up = ↖
    }
    if (keysDown["ArrowDown"]) {
      dx += 1;
      //   dy += 1; // isometric down = ↘
    }
    if (keysDown["ArrowLeft"]) {
      dy += 1;
      //   dy += 1; // isometric left = ↙
    }
    if (keysDown["ArrowRight"]) {
      dy -= 1;
      //   dy -= 1; // isometric right = ↗
    }

    if (dx !== 0 || dy !== 0) {
      movePlayer(dx, dy);
    }
  }

  // ======================================================
  // 🚀 JOYSTICK SUPPORT
  // ======================================================
  // Create zone for joystick
  const joystickZone = document.createElement("div");
  joystickZone.className = "joystick-zone";
  document.body.appendChild(joystickZone);

  // Basic CSS for joystick zone
  Object.assign(joystickZone.style, {
    position: "absolute",
    bottom: "100px",
    left: "100px",
    width: "150px",
    height: "150px",
    zIndex: 9999,
  });

  const joystick = nipplejs.create({
    zone: joystickZone,
    mode: "static",
    position: { left: "50%", top: "50%" }, // center inside zone
    color: "white",
    size: 120,
    restJoystick: true,
  });

  let joystickActive = false;

  joystick.on("move", (evt, data) => {
    if (!data.direction) return;

    let dx = 0,
      dy = 0;

    switch (data.direction.angle) {
      case "up": // ↖
        dx = -1;
        dy = -1;
        break;
      case "down": // ↘
        dx = 1;
        dy = 1;
        break;
      case "left": // ↙
        dx = -1;
        dy = 1;
        break;
      case "right": // ↗
        dx = 1;
        dy = -1;
        break;
    }

    if (!joystickActive) {
      joystickActive = true;
      movePlayer(dx, dy);

      setTimeout(() => {
        joystickActive = false;
      }, 250); // step cooldown
    }
  });

  joystick.on("end", () => {
    joystickActive = false;
  });
  app.stage.addChild(animatedSprite);

  animatedSprite.play();
})();
