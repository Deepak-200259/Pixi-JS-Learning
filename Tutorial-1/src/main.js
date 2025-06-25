import {
  Application,
  Graphics,
  Text,
  TextStyle,
  Assets,
  Sprite,
  Container,
} from "pixi.js";
import { initDevtools } from "@pixi/devtools";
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

  initDevtools({ app: app });

  app.renderer.background.alpha = 0.3; // Need to change this too when changing alpha of the canvas
  app.canvas.style.position = "absolute";

  /**
   * Geometric Shapes
   */
  // Rectangle
  // const rectangle = new Graphics();
  // rectangle.rect(200, 200, 100, 150); // It takes 4 arguments i.e. position x, position y, width, height respectively
  // rectangle.fill({
  //   color: 0xffea00,
  //   alpha: 0.9,
  //   rotate: Math.PI / 2,
  // }); // For Filling the rectangle with color, alpha
  // rectangle.stroke({
  //   color: 0x00ff00,
  //   width: 4,
  // });
  // app.stage.addChild(rectangle); // Stage is more likely like a scene

  // Star
  const star = new Graphics()
    .star(1000, 200, 20, 80, 2, Math.PI / 3)
    .fill({ color: 0xffffff }); // Chaining functions
  app.stage.addChild(star);

  // Circle
  // const circle = new Graphics().circle(500, 500, 20).fill({ color: 0xff0000 });
  // app.stage.addChild(circle);

  // Polygon
  const polygon = {};
  polygon.triangle = new Graphics()
    .poly([
      { x: 1000, y: 500 },
      { x: 1200, y: 700 },
      { x: 800, y: 700 },
    ])
    .fill({ color: 0x0f00ff });
  app.stage.addChild(polygon.triangle);

  /**
   * Text
   */
  // Text Style
  const style = new TextStyle({
    fill: 0xffffff,
    fontSize: 72,
    fontFamily: "Sevillana",
  });
  const text = new Text({
    text: "Hello Pixi!",
    style: style,
  });

  app.stage.addChild(text);

  /**
   * Sprites
   */
  const texture = await Assets.load("images/logo.png");
  //   const sprite = Sprite.from(texture); // Will create Sprite from texture directly. No need to add new keyword.

  const sprite = new Sprite(texture);
  sprite.position.x = 100;
  sprite.position.y = 370;
  //   sprite.width = 200;
  //   sprite.height = 200;
  //   sprite.scale.set(0.5, 0.5);
  //   sprite.skew.set(-Math.PI / 4, 0);  // Will skew
  //   sprite.pivot.set(100, 100); // Considering image is of 200x200, Manual setting of center with absolute values
  //   sprite.anchor.set(0.5, 0.5); // Center the anchor - with relative values
  sprite.rotation = Math.PI / 4;
  app.stage.addChild(sprite);

  /**
   * Events
   */
  // rectangle.eventMode = "static";
  // rectangle.on("mousedown", moveRect);
  // rectangle.cursor = "pointer"; // For hovering
  // function moveRect() {
  //   rectangle.position.x -= 10;
  //   rectangle.position.y += 10;
  // }

  /**
   * Ticker
   */

  const circle = new Graphics();

  const rectangle = new Graphics();
  app.ticker.add(() => {
    circle
      .circle(
        Math.random() * app.screen.width,
        Math.random() * app.screen.height,
        10
      )
      .fill({ color: 0xff00ff });
    app.stage.addChild(circle);
  });
  app.ticker.add(() => {
    rectangle
      .rect(
        Math.random() * app.screen.width,
        Math.random() * app.screen.height,
        10,
        10
      )
      .fill({ color: 0x00ffff });
    app.stage.addChild(rectangle);
  });

  document.body.appendChild(app.canvas);
})(); // IIFE - Immidietely Invoked Function Expression
