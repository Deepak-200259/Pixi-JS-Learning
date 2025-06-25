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

  /**
   * Bundles
   */
  // Assets.addBundle("spartans", {
  //   girl_spartan: "/images/spartan-girl.png",
  //   boy_spartan: "/images/spartan-boy.png",
  // });
  // Assets.addBundle("ninjas", {
  //   girl_ninja: "/images/ninja-girl.png",
  //   boy_ninja: "/images/ninja-boy.png",
  // });
  // let loadedAssets = null;
  // const isNinja = window.location.href.includes("#ninja");
  // if (isNinja) {
  //   loadedAssets = await Assets.loadBundle("ninjas");
  // } else {
  //   loadedAssets = await Assets.loadBundle("spartans");
  // }
  // console.log(loadedAssets);

  /**
   * Manifest.json
   */
  await Assets.init({ manifest: "/manifest.json" });
  let loadedAssets = null;
  const isNinja = window.location.href.includes("#ninja");
  if (isNinja) {
    loadedAssets = await Assets.loadBundle("ninjas");
  } else {
    loadedAssets = await Assets.loadBundle("spartans");
  }
  console.log(loadedAssets);

  /**
   * Container
   */
  const mainContainer = new Container();
  mainContainer.label = "Warriors Container";
  app.stage.addChild(mainContainer);

  const heroCardsContainer = new Container();
  heroCardsContainer.label = "Hero Cards";

  const boyCard = new Container();
  boyCard.label = "Spartan Boy Container";

  const girlCard = new Container();
  girlCard.label = "Spartan Girl Container";

  const girlTexture = isNinja
    ? loadedAssets.girl_ninja
    : loadedAssets.girl_spartan;
  const boyTexture = isNinja
    ? loadedAssets.boy_ninja
    : loadedAssets.boy_spartan;
  const federoFont = await Assets.load("fonts/Federo/Federo-Regular.ttf");
  const girlSprite = new Sprite(girlTexture);
  const boySprite = new Sprite(boyTexture);

  girlSprite.anchor.set(0.5, 0.5);
  boySprite.anchor.set(0.5, 0.5);

  const headingTextStyle = new TextStyle({
    fontSize: 72,
    fill: 0xffffff,
    fontFamily: federoFont.family,
  });

  const warriorsHeadingText = new Text({
    text: isNinja ? "MEET THE NINJA'S" : "MEET THE SPARTAN WARRIORS",
    style: headingTextStyle,
  });

  warriorsHeadingText.anchor.set(0.5, 0.5);
  warriorsHeadingText.position.set(
    app.canvas.width / 2,
    0 + warriorsHeadingText.height / 2
  );
  boySprite.position.set(
    app.canvas.width / 3,
    0 + warriorsHeadingText.height + boySprite.height / 2
  );
  girlSprite.position.set(
    (app.canvas.width * 2) / 3,
    0 + warriorsHeadingText.height + girlSprite.height / 2
  );

  mainContainer.addChild(warriorsHeadingText);
  mainContainer.addChild(heroCardsContainer);

  boyCard.addChild(boySprite);
  heroCardsContainer.addChild(boyCard);

  girlCard.addChild(girlSprite);
  heroCardsContainer.addChild(girlCard);

  const spartanLabelTextStyle = new TextStyle({
    fontSize: 48,
    fill: 0xffffff,
    fontFamily: federoFont.family,
  });
  const boyLabel = new Text({
    text: isNinja ? "NINJA - MALE" : "SPARTAN - MALE",
    style: spartanLabelTextStyle,
  });
  const girlLabel = new Text({
    text: isNinja ? "NINJA - FEMALE" : "SPARTAN - FEMALE",
    style: spartanLabelTextStyle,
  });
  boyLabel.anchor.set(0.5, 0.5);
  girlLabel.anchor.set(0.5, 0.5);
  boyLabel.position.set(
    app.canvas.width / 3,
    0 + boySprite.position.y + boySprite.height / 2
  );
  girlLabel.position.set(
    app.canvas.width * (2 / 3),
    0 + girlSprite.position.y + girlSprite.height / 2
  );
  mainContainer.position.set(
    0,
    app.canvas.height / 2 - mainContainer.height / 2
  );
  boyCard.addChild(boyLabel);
  girlCard.addChild(girlLabel);
  //   boyCard.pivot.x = boyCard.pivot.x + boyCard.width / 2;
  //   boyCard.pivot.y = boyCard.pivot.y + boyCard.height / 2;

  //Events
  boyCard.eventMode = "static";
  girlCard.eventMode = "static";
  let spartanBoyClickable = true,
    spartanGirlClickable = true;
  boyCard.on("mousedown", () => {
    if (spartanBoyClickable) {
      spartanBoyClickable = false;
      gsap
        .timeline()
        .to(boyCard.scale, {
          duration: 0.15,
          x: 1.05,
          y: 1.05,
        })
        .to(boyCard.scale, {
          duration: 0.15,
          x: 1,
          y: 1,
        })
        .then(() => {
          spartanBoyClickable = true;
        });
    }
  });
  girlCard.on("mousedown", () => {
    if (spartanGirlClickable) {
      spartanGirlClickable = false;
      gsap
        .timeline()
        .to(girlCard.scale, {
          duration: 0.15,
          x: 1.05,
          y: 1.05,
        })
        .to(girlCard.scale, {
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
