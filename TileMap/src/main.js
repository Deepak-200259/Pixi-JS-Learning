import { Application, Assets, Container, Sprite } from "pixi.js";
import { initDevtools } from "@pixi/devtools";
import { CompositeTilemap } from "@pixi/tilemap";
(async () => {
  const app = new Application();
  const sizes = {
    x: window.innerWidth,
    y: window.innerHeight,
    pixelRatio: window.devicePixelRatio,
  };
  await app.init({
    // width: sizes.x,
    // height: sizes.y,
    resizeTo: window, // instead of giving manually width and height, we can assign the canvas to resize according to the height and width of an element i.e. in this case : Window
    backgroundAlpha: 1, // Transparency of canvas
    backgroundColor: 0x000000, // Color of Canvas
    antialias: true, // Avoid, Only use where needed as it can result in performance issues
  });

  app.renderer.background.alpha = 0.3; // Need to change this too when changing alpha of the canvas
  app.canvas.style.position = "absolute";

  /**
   * Debug
   */
  initDevtools({ app: app });

  /**
   * TileMap
   */
  const mapContainer = new Container();
  app.stage.addChild(mapContainer);
  const Base_URL_of_TileMap = "tilemap";
  const loadAssets = async () => {
    Assets.add({ alias: "tileMap", src: "tilemap/IsometricMap.json" });
    await Assets.load(["tileMap"]);
  };

  await loadAssets();
  const tileMapAsset = Assets.get("tileMap");
  const tileHeight = tileMapAsset.height;
  const tileWidth = tileMapAsset.width;
  const tileMapWidth = tileMapAsset.tilewidth;
  const tileMapHeight = tileMapAsset.tileheight;

  const buildTileMap = async () => {
    const tileMapLayers = tileMapAsset.layers;
    const texturesInfo = tileMapAsset.tilesets;
    let FloorData = {},
      CarpetsData = {};
    for (let i = 0; i < texturesInfo.length; i++) {
      const assetName = texturesInfo[i].source;
      if (assetName.includes("Floors")) {
        FloorData.TextureInfo = texturesInfo[i];
        const newString = FloorData.TextureInfo.source.replace(".tsx", ".json");
        FloorData.TextureInfo.source = newString;
      }
      if (assetName.includes("Carpets")) {
        CarpetsData.TextureInfo = texturesInfo[i];
        const newString = CarpetsData.TextureInfo.source.replace(
          ".tsx",
          ".json"
        );
        CarpetsData.TextureInfo.source = newString;
      }
    }
    for (let i = 0; i < tileMapLayers.length; i++) {
      if (tileMapLayers[i].name === "Floors") {
        FloorData.TilesInfo = tileMapLayers[i];
      }
      if (tileMapLayers[i].name === "Carpets") {
        CarpetsData.TilesInfo = tileMapLayers[i];
      }
    }

    Assets.add({
      alias: "floorLayer",
      src: `${Base_URL_of_TileMap}/${FloorData.TextureInfo.source}`,
    });
    Assets.add({
      alias: "carpetsLayer",
      src: `${Base_URL_of_TileMap}/${CarpetsData.TextureInfo.source}`,
    });
    await Assets.load(["floorLayer", "carpetsLayer"]);

    buildLayers(tileMapLayers, "Floors", "floorLayer");
    // buildLayers(tileMapLayers, "Carpets", "carpetsLayer");
  };

  async function buildLayers(tileLayers, name, assetName) {
    let requiredTileLayer = null;
    const tileLayerData = Assets.get(assetName);
    const TilesTextures = [];
    for (let i = 0; i < tileLayerData.tiles.length; i++) {
      const imageURL = tileLayerData.tiles[i].image;
      Assets.add({
        alias: name + tileLayerData.tiles[i].id,
        src: Base_URL_of_TileMap + "/" + imageURL,
      });
      await Assets.load(name + tileLayerData.tiles[i].id);
      TilesTextures.push(Assets.get(name + tileLayerData.tiles[i].id));
    }
    for (let i = 0; i < tileLayers.length; i++) {
      if (tileLayers[i].name === name) {
        requiredTileLayer = tileLayers[i];
      }
    }
    const tileSprites = [];
    if (requiredTileLayer) {
      let tileData = requiredTileLayer.data;
      for (let i = 0; i < tileData.length; i++) {
        for (let j = 0; j < TilesTextures.length; j++) {
          if (tileData[i] === j) {
            const tile = TilesTextures[j];
            const tileSprite = new Sprite(tile);
            tileSprites.push(tileSprite);
            mapContainer.addChild(tileSprite);
          }
        }
      }

      // POSITIONING
      const gridWidth = 32;
      const tileWidth = 512;
      const tileHeight = tileWidth / 2;

      const size = 16;
      const matrix = [];
      for (let row = 0; row < size; row++) {
        matrix[row] = tileSprites.slice(row * size, row * size + size);
      }
      for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix[i].length; j++) {
          const sprite = matrix[i][j];
          sprite.index = { i, j };
          const { x, y } = getIsometricTilePosition(
            tileWidth,
            tileHeight,
            i,
            j,
            gridWidth
          );
          sprite.x = x - 128 * i + 128 * j;
          sprite.y = y + sprite.height + 128;
        }
      }
      mapContainer.x = sizes.x / 2 - matrix[0][0].x;
      mapContainer.y = sizes.y / 2 - matrix[0][0].y;

    }
  }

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
      x: isoX + gridWidth * tileWidth,
      y: isoY,
    };
  }

  buildTileMap();

  /**
   * Update
   */
  app.ticker.add(() => {});
  document.body.appendChild(app.canvas);
})(); // IIFE - Immidietely Invoked Function Expression
