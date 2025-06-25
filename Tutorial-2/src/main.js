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

  const warriorsContainer = new Container();
  warriorsContainer.label = "Warriors Container";
  app.stage.addChild(warriorsContainer);

  const heroCardsContainer = new Container();
  heroCardsContainer.label = "Hero Cards";

  const spartanBoyCard = new Container();
  spartanBoyCard.label = "Spartan Boy Container";

  const spartanGirlCard = new Container();
  spartanGirlCard.label = "Spartan Girl Container";

  const spartanGirlTexture = await Assets.load("images/spartan-girl.png");
  const spartanBoyTexture = await Assets.load("images/spartan-boy.png");
  const federoFont = await Assets.load("fonts/Federo/Federo-Regular.ttf");
  const spartanGirlSprite = new Sprite(spartanGirlTexture);
  const spartanBoySprite = new Sprite(spartanBoyTexture);

  spartanGirlSprite.anchor.set(0.5, 0.5);
  spartanBoySprite.anchor.set(0.5, 0.5);

  const headingTextStyle = new TextStyle({
    fontSize: 72,
    fill: 0xffffff,
    fontFamily: federoFont.family,
  });

  const warriorsHeadingText = new Text({
    text: "MEET THE SPARTAN WARRIORS",
    style: headingTextStyle,
  });

  warriorsHeadingText.anchor.set(0.5, 0.5);
  warriorsHeadingText.position.set(
    app.canvas.width / 2,
    0 + warriorsHeadingText.height / 2
  );
  spartanBoySprite.position.set(
    app.canvas.width / 3,
    0 + warriorsHeadingText.height + spartanBoySprite.height / 2
  );
  spartanGirlSprite.position.set(
    (app.canvas.width * 2) / 3,
    0 + warriorsHeadingText.height + spartanGirlSprite.height / 2
  );

  warriorsContainer.addChild(warriorsHeadingText);
  warriorsContainer.addChild(heroCardsContainer);

  spartanBoyCard.addChild(spartanBoySprite);
  heroCardsContainer.addChild(spartanBoyCard);

  spartanGirlCard.addChild(spartanGirlSprite);
  heroCardsContainer.addChild(spartanGirlCard);

  const spartanLabelTextStyle = new TextStyle({
    fontSize: 48,
    fill: 0xffffff,
    fontFamily: federoFont.family,
  });
  const spartanBoyLabel = new Text({
    text: "SPARTAN - MALE",
    style: spartanLabelTextStyle,
  });
  const spartanGirlLabel = new Text({
    text: "SPARTAN - FEMALE",
    style: spartanLabelTextStyle,
  });
  spartanBoyLabel.anchor.set(0.5, 0.5);
  spartanGirlLabel.anchor.set(0.5, 0.5);
  spartanBoyLabel.position.set(
    app.canvas.width / 3,
    0 + spartanBoySprite.position.y + spartanBoySprite.height / 2
  );
  spartanGirlLabel.position.set(
    app.canvas.width * (2 / 3),
    0 + spartanGirlSprite.position.y + spartanGirlSprite.height / 2
  );
  warriorsContainer.position.set(
    0,
    app.canvas.height / 2 - warriorsContainer.height / 2
  );
  spartanBoyCard.addChild(spartanBoyLabel);
  spartanGirlCard.addChild(spartanGirlLabel);
  //   spartanBoyCard.pivot.x = spartanBoyCard.pivot.x + spartanBoyCard.width / 2;
  //   spartanBoyCard.pivot.y = spartanBoyCard.pivot.y + spartanBoyCard.height / 2;

  //Events
  spartanBoyCard.eventMode = "static";
  spartanGirlCard.eventMode = "static";
  let spartanBoyClickable = true,
    spartanGirlClickable = true;
  spartanBoyCard.on("mousedown", () => {
    if (spartanBoyClickable) {
      spartanBoyClickable = false;
      gsap
        .timeline()
        .to(spartanBoyCard.scale, {
          duration: 0.15,
          x: 1.05,
          y: 1.05,
        })
        .to(spartanBoyCard.scale, {
          duration: 0.15,
          x: 1,
          y: 1,
        })
        .then(() => {
          spartanBoyClickable = true;
        });
    }
  });
  spartanGirlCard.on("mousedown", () => {
    if (spartanGirlClickable) {
      spartanGirlClickable = false;
      gsap
        .timeline()
        .to(spartanGirlCard.scale, {
          duration: 0.15,
          x: 1.05,
          y: 1.05,
        })
        .to(spartanGirlCard.scale, {
          duration: 0.15,
          x: 1,
          y: 1,
        })
        .then(() => {
          spartanGirlClickable = true;
        });
    }
  });

  document.body.appendChild(app.canvas);
})();
