import { Application, Sprite, Spritesheet, Assets } from "pixi.js";
import { initDevtools } from "@pixi/devtools";
import gsap from "gsap";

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

  // --- Tile Atlas ---
  const groundTileAtlas = {
    frames: {
      "floor-1": { frame: { x: 0, y: 0, w: 18, h: 18 } },
    },
    meta: {
      image: "/images/spritesheets/IsometricBlock.png",
      size: { w: 108, h: 108 },
    },
  };
  const girlWalkAtlas = {
    frames: {
      "girl-walk-down-1": { frame: { x: 0, y: 37.22, w: 23.22, h: 37.22 } },
      "girl-walk-down-2": { frame: { x: 23.22, y: 37.22, w: 23.22, h: 37.22 } },
      "girl-walk-down-3": { frame: { x: 46.44, y: 37.22, w: 23.22, h: 37.22 } },
      "girl-walk-down-4": { frame: { x: 69.66, y: 37.22, w: 23.22, h: 37.22 } },
      "girl-walk-down-5": { frame: { x: 92.88, y: 37.22, w: 23.22, h: 37.22 } },
      "girl-walk-down-6": { frame: { x: 116.1, y: 37.22, w: 23.22, h: 37.22 } },
      "girl-walk-down-7": {
        frame: { x: 139.32, y: 37.22, w: 23.22, h: 37.22 },
      },
      "girl-walk-down-8": {
        frame: { x: 162.54, y: 37.22, w: 23.22, h: 37.22 },
      },
      "girl-walk-down-9": {
        frame: { x: 185.76, y: 37.22, w: 23.22, h: 37.22 },
      },
    },
    meta: {
      image: "/images/spritesheets/girlwalk.png",
      size: { w: 209, h: 326 },
    },
    animations: {
      "girl-walk-down": [
        "girl-walk-down-1",
        "girl-walk-down-2",
        "girl-walk-down-3",
        "girl-walk-down-4",
        "girl-walk-down-5",
        "girl-walk-down-6",
        "girl-walk-down-7",
        "girl-walk-down-8",
        "girl-walk-down-9",
      ],
    },
  };
  const screenWidthCenter = window.innerWidth / 2;
  const screenHeightCenter = window.innerHeight / 2;
  // Load texture & parse atlas
  const floorTileTexture = await Assets.load(groundTileAtlas.meta.image);
  const floorTileSpritesheet = new Spritesheet(
    floorTileTexture,
    groundTileAtlas
  );
  await floorTileSpritesheet.parse();

  const gridWidth = 10;
  const tiles = [];

  // --- Create Grid ---
  for (let i = 0; i < gridWidth; i++) {
    tiles[i] = [];
    for (let j = 0; j < gridWidth; j++) {
      const sprite = new Sprite(floorTileSpritesheet.textures["floor-1"]);
      sprite.width = 128;
      sprite.height = 128;

      const { x, y } = getIsometricTilePosition(
        sprite.width,
        sprite.height,
        i,
        j,
        gridWidth
      );
      sprite.x = x;
      sprite.y = y;

      app.stage.addChild(sprite);
      tiles[i][j] = sprite;
    }
  }

  // --- Track hovered tile ---
  let lastTile = null;

  window.addEventListener("mousemove", (e) => {
    const { i, j } = screenToTile(128, 128, e.clientX, e.clientY, gridWidth);

    if (i >= 0 && j >= 0 && i < gridWidth && j < gridWidth) {
      if (lastTile && lastTile !== tiles[i][j]) {
        // Reset old one
        gsap.to(lastTile, { y: lastTile.originalY, duration: 0.2 });
      }

      const tile = tiles[i][j];
      if (!tile.originalY) tile.originalY = tile.y;

      if (lastTile !== tile) {
        gsap.to(tile, { y: tile.originalY - 20, duration: 0.2 });
        lastTile = tile;
      }
    }
  });

  // --- Helpers ---
  function getIsometricTilePosition(
    tileWidth,
    tileHeight,
    posX,
    posY,
    gridWidth
  ) {
    const a = tileWidth / 2;
    const b = -tileWidth / 2;
    const c = tileHeight / 4;
    const d = tileHeight / 4;

    const isoX = posX * a + posY * b;
    const isoY = posX * c + posY * d;

    return {
      x: isoX + (tileWidth * gridWidth) / 2 - 128 / 2,
      y: isoY,
    };
  }

  function screenToTile(tileWidth, tileHeight, screenX, screenY, gridWidth) {
    const a = tileWidth / 2;
    const b = -tileWidth / 2;
    const c = tileHeight / 4;
    const d = tileHeight / 4;

    const isoX = screenX - (tileWidth * gridWidth) / 2;
    const isoY = screenY;

    const det = a * d - b * c;
    const invA = d / det;
    const invB = -b / det;
    const invC = -c / det;
    const invD = a / det;

    const tileX = isoX * invA + isoY * invB;
    const tileY = isoX * invC + isoY * invD;

    return {
      i: Math.floor(tileX),
      j: Math.floor(tileY),
    };
  }
})();
