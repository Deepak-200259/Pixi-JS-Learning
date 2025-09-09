import {
  Application,
  Graphics,
  Text,
  TextStyle,
  Assets,
  Sprite,
  Container,
  Spritesheet,
  AnimatedSprite,
} from "pixi.js";
import { initDevtools } from "@pixi/devtools";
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

  // app.renderer.background.alpha = 0.3; // Need to change this too when changing alpha of the canvas
  app.canvas.style.position = "absolute";

  /**
   * SprtieSheet Atlas creation
   */

  const runSpriteAtlas = {
    frames: {
      run1: {
        frame: { x: 0, y: 0, w: 71.67, h: 203.5 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, y: 0, w: 100, h: 125 },
      },
      run2: {
        frame: { x: 156.5, y: 0, w: 156.5, h: 203.5 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, y: 0, w: 100, h: 125 },
      },
      run3: {
        frame: { x: 156.5 * 2, y: 0, w: 156.5, h: 203.5 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, h: 0, w: 100, h: 125 },
      },
      run4: {
        frame: { x: 156.5 * 3, y: 0, w: 156.5, h: 203.5 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, h: 0, w: 100, h: 125 },
      },
      run5: {
        frame: { x: 156.5 * 0, y: 0, w: 156.5, h: 203.5 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, h: 0, w: 100, h: 125 },
      },
      run6: {
        frame: { x: 156.5 * 1, y: 0, w: 156.5, h: 203.5 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, h: 0, w: 100, h: 125 },
      },
      run7: {
        frame: { x: 156.5 * 2, y: 0, w: 156.5, h: 203.5 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, h: 0, w: 100, h: 125 },
      },
      run8: {
        frame: { x: 156.5 * 3, y: 0, w: 156.5, h: 203.5 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, h: 0, w: 100, h: 125 },
      },
    },
    meta: {
      image: "/images/spritesheets/run.avif",
      size: { w: 626, h: 407 },
    },
    animations: {
      run: ["run1", "run2", "run3", "run4", "run5", "run6", "run7", "run8"],
    },
  };
  const spriteAtlas = {
    frames: {
      walk1: {
        frame: { x: 0, y: 0, w: 71.67, h: 157 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, y: 0, w: 100, h: 125 },
      },
      walk2: {
        frame: { x: 71.67, y: 0, w: 71.67, h: 157 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, y: 0, w: 100, h: 125 },
      },
      walk3: {
        frame: { x: 71.67 * 2, y: 0, w: 71.67, h: 157 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, y: 0, w: 100, h: 125 },
      },
      walk4: {
        frame: { x: 71.67 * 3, y: 0, w: 71.67, h: 157 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, y: 0, w: 100, h: 125 },
      },
      walk5: {
        frame: { x: 71.67 * 4, y: 0, w: 71.67, h: 157 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, y: 0, w: 100, h: 125 },
      },
      walk6: {
        frame: { x: 71.67 * 5, y: 0, w: 71.67, h: 157 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, y: 0, w: 100, h: 125 },
      },
      walk7: {
        frame: { x: 71.67 * 6, y: 0, w: 71.67, h: 157 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, y: 0, w: 100, h: 125 },
      },
      walk8: {
        frame: { x: 71.67 * 7, y: 0, w: 71.67, h: 157 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, y: 0, w: 100, h: 125 },
      },
      walk9: {
        frame: { x: 71.67 * 8, y: 0, w: 71.67, h: 157 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, y: 0, w: 100, h: 125 },
      },
      walk10: {
        frame: { x: 71.67 * 9, y: 0, w: 71.67, h: 157 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, y: 0, w: 100, h: 125 },
      },
      walk11: {
        frame: { x: 71.67 * 10, y: 0, w: 71.67, h: 157 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, y: 0, w: 100, h: 125 },
      },
      walk12: {
        frame: { x: 71.67 * 11, y: 0, w: 71.67, h: 157 },
        sourceSize: { w: 100, h: 125 },
        spriteSourceSize: { x: 0, y: 0, w: 100, h: 125 },
      },
    },
    meta: {
      image: "/images/spritesheets/walk-2.png",
      size: { w: 860, h: 157 },
    },
    animations: {
      walk: [
        "walk1",
        "walk2",
        "walk3",
        "walk4",
        "walk5",
        "walk6",
        "walk7",
        "walk8",
        "walk9",
        "walk10",
        "walk11",
        "walk12",
      ],
    },
  };
  console.log(spriteAtlas);

  const texture = await Assets.load(spriteAtlas.meta.image);
  const spriteSheet = new Spritesheet(texture, spriteAtlas);
  await spriteSheet.parse();
  const animatedSprite = new AnimatedSprite(spriteSheet.animations.walk);
  animatedSprite.animationSpeed = 0.2;
  document.body.appendChild(app.canvas);
  app.stage.addChild(animatedSprite);
  animatedSprite.play();
})();
