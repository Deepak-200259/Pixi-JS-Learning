import { Application, Sprite, Assets, Container } from "pixi.js";
import { initDevtools } from "@pixi/devtools";
import gsap from "gsap";
import nipplejs from "nipplejs";

(async () => {
  const app = new Application();
  await app.init({
    resizeTo: window,
    backgroundAlpha: 1,
    backgroundColor: 0x000000,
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
  map.grid.forEach((row) => {
    const { type } = row;
    const { x: i, z: j } = row.position;
    tiles[i] = [];
    if(type ==='grass'){
        const sprite = new Sprite(floorTileTexture);
        sprite.width = tileWidth;
        sprite.height = tileHeight;
        const isoX = (i - j) * (tileWidth / 2);
        const isoY = (i + j) * (tileHeight / 2 - 4);
        sprite.x = offsetX + isoX;
        sprite.y = offsetY + isoY;
        world.addChild(sprite);
        tiles[i][j] = sprite;
    }
  });

  // --- Load player sprites ---
  const man_north_east = await Assets.load("./images/man-ne.png");
  const man_north_west = await Assets.load("./images/man-nw.png");
  const man_south_east = await Assets.load("./images/man-se.png");
  const man_south_west = await Assets.load("./images/man-sw.png");

  // --- Create player ---
  const man = new Sprite(man_north_east);
  man.width = 128;
  man.height = 178;
  man.anchor.set(0.35, 0.75);
  world.addChild(man);

  let currentPosition = { x: 5, y: 5 };

  function gridToIso(i, j) {
    const isoX = (i - j) * (tileWidth / 2);
    const isoY = (i + j) * (tileHeight / 2 - 4);
    return { x: offsetX + isoX, y: offsetY + isoY };
  }

  function placePlayer() {
    const isoPos = gridToIso(currentPosition.x, currentPosition.y);
    man.x = isoPos.x + man.width / 2 + 4;
    man.y = isoPos.y + 8;
  }
  placePlayer();

  // --- Center camera on player ---
  function updateCamera() {
    gsap.to(world, {
      x: app.renderer.width / 2 - man.x,
      y: app.renderer.height / 2 - man.y,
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
})();
