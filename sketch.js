
const CANVAS_W = 1000;   // Body
const CANVAS_H = 600;

const FADE_SPEED = 0.02;   
const SHIP_W = 400;        // MF spaceship size
const SHIP_H = 200;
const SHIP_MARGIN = 40;

// Planet  fade 
const PLANET_W = 220;      
const PLANET_H = 220;
const PLANET_FADE_SPEED = 0.03; 


let x = 200;
let y = 300;
let spaceship;

const bgFiles = ["background_001.png", "background_002.png"]; // show off the stars !
let bgs = [];
let currentBg = 0;
let nextBg = 0;
let fading = false;
let fadeAmt = 0;

// Planet state
let planetImg;
let planetAlpha = 0;        
let planetTargetAlpha = 0;  

function preload() {

  for (let i = 0; i < bgFiles.length; i++) {
    bgs[i] = loadImage(bgFiles[i]);
  }

  // ship
  spaceship = loadImage("spaceship_001.gif"); // Sodaro Spaceship


  planetImg = loadImage("planet_001.png");
}

function setup() {
  const cnv = createCanvas(CANVAS_W, CANVAS_H);

  const holder = document.getElementById('p5-holder');
  if (holder) cnv.parent('p5-holder');

  imageMode(CORNER);
  textFont('Orbitron'); 
}

function draw() {


  if (fading) {
    fadeAmt += FADE_SPEED;
    if (fadeAmt >= 1) {
      fadeAmt = 0;
      fading = false;
      currentBg = nextBg;
    }
  }

  imageMode(CORNER);
  if (fading) {
    noTint();
    image(bgs[currentBg], 0, 0, width, height);
    tint(255, fadeAmt * 255);
    image(bgs[nextBg], 0, 0, width, height);
    noTint();
  } else {
    noTint();
    image(bgs[currentBg], 0, 0, width, height);
  }


  if (planetAlpha < planetTargetAlpha) {
    planetAlpha = min(planetTargetAlpha, planetAlpha + PLANET_FADE_SPEED);
  } else if (planetAlpha > planetTargetAlpha) {
    planetAlpha = max(planetTargetAlpha, planetAlpha - PLANET_FADE_SPEED);
  }

  if (planetAlpha > 0) {
    imageMode(CENTER);
    tint(255, planetAlpha * 255);




    const planetX = width - 180;
    const planetY = height / 2;
    image(planetImg, planetX, planetY, PLANET_W, PLANET_H);
    noTint();
  }

  //  Spaceship 
  imageMode(CENTER);
  image(spaceship, x, y, SHIP_W, SHIP_H);


  if (keyIsDown(65)) y = max(SHIP_MARGIN, y - 4);          // 'A' up
  if (keyIsDown(90)) y = min(height - SHIP_MARGIN, y + 4); // 'Z' down
}

function keyPressed() {

  if (keyCode === LEFT_ARROW)  startFade((currentBg - 1 + bgs.length) % bgs.length);
  if (keyCode === RIGHT_ARROW) startFade((currentBg + 1) % bgs.length);


  if (keyCode === UP_ARROW) {
    planetTargetAlpha = (planetTargetAlpha === 0) ? 1 : 0;
  }
}

function startFade(nextIndex) {
  if (nextIndex === currentBg) return;
  nextBg = nextIndex;
  fading = true;
  fadeAmt = 0;
}


// sourses and inspiration
// https://p5js.org/reference/p5/p5.Element/?utm_source=chatgpt.com
// https://www.geeksforgeeks.org/javascript/p5-js-tint-function/?utm_source=chatgpt.com
// https://stackoverflow.com/questions/69846776/how-can-i-make-two-images-fade-in-and-out-by-scrolling-with-p5?utm_source=chatgpt.com
// 