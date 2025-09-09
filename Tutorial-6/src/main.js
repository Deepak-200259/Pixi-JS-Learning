import {
  Application,
  Graphics,
  Text,
  TextStyle,
  Assets,
  Sprite,
  Container,
  TilingSprite,
  BlurFilter,
  NoiseFilter,
} from "pixi.js";
import { initDevtools } from "@pixi/devtools";
import { Howl } from "howler";
import gsap from "gsap";
(async () => {
  const app = new Application();
  await app.init({
    // width: sizes.x,
    // height: sizes.y,
    resizeTo: window, // instead of giving manually width and height, we can assign the canvas to resize according to the height and width of an element i.e. in this case : Window
    backgroundAlpha: 1, // Transparency of canvas
    backgroundColor: 0x000000, // Color of Canvas
    antialias: true, // Avoid, Only use where needed as it can result in performance issues
  });

  initDevtools({ app: app });

  app.renderer.background.alpha = 0.3; // Need to change this too when changing alpha of the canvas
  app.canvas.style.position = "absolute";
  document.body.appendChild(app.canvas);

  /**
   * Tiling Sprite
   */
  const texture = await Assets.load("images/bg-2.avif");
  const bgSprite = new TilingSprite({
    texture: texture,
    width: app.canvas.width,
    height: app.canvas.height,
  });
  bgSprite.tileScale.set(2.1, 2.1);

  app.ticker.add(() => {
    bgSprite.tilePosition.x -= 1;
  });
  /**
   * Postprocessing filters
   */
  bgSprite.filters = [
    new BlurFilter({ strength: 10 }),
    new NoiseFilter({ noise: 0.2 }),
  ]; // Order of filters Matters
  app.stage.addChild(bgSprite);

  /**
   * Audios - Howler
   */

  const sound = new Howl({
    src: ["/audios/bubble-pop-293342.mp3"],
  });
  window.addEventListener("click", () => {
    sound.play();
  });
})();
