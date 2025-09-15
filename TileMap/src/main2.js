import { Application, Assets, Sprite } from "pixi.js";
import { xml2js } from "xml-js";
import xmlText from "../public/tilemap/Carpets.tsx?raw";

(async () => {
  const app = new Application();
  await app.init({ resizeTo: window, backgroundColor: 0x333333 });
  document.body.appendChild(app.canvas);

  // 1. Load map JSON (exported from Tiled, references the external TSX)
  const mapData = await Assets.load("tilemap/IsometricMap.json");

  // 2. Load and parse the external TSX (XML → JS object)
  const tsx = xml2js(xmlText, { compact: true });
  console.log("TSX parsed:", tsx);

  const tileset = mapData.tilesets[0];
  console.log(tileset);
  
  const firstGid = tileset.firstgid;

  // 3. Build gid → texture map
  const gidToTexture = {};
  const tiles = tsx.tileset.tile; // array of <tile> nodes

  for (const tile of tiles) {
    const id = parseInt(tile._attributes.id);
    const img = tile.image._attributes.source;
    const src = "tilemap/" + img;

    const tex = await Assets.load(src);
    gidToTexture[firstGid + id] = tex;
  }

  // 4. Draw layers
  const tileW = mapData.tilewidth;
  const tileH = mapData.tileheight;

  mapData.layers.forEach((layer) => {
    if (layer.type !== "tilelayer") return;

    layer.data.forEach((gid, index) => {
      if (gid === 0) return; // empty tile

      const col = index % layer.width;
      const row = Math.floor(index / layer.width);

      const tex = gidToTexture[gid];
      if (!tex) return;

      const sprite = new Sprite(tex);

      // --- Isometric placement ---
      sprite.x = (col - row) * (tileW / 2) + (mapData.width * tileW) / 2;
      sprite.y = (col + row) * (tileH / 2);

      app.stage.addChild(sprite);
    });
  });
})();
