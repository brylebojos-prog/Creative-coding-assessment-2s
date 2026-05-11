let img;

function preload() {
  img = loadImage('shark.jpg');
}

function setup() {
  createCanvas(400, 400);

  let m = createGraphics(400, 400);
  m.fill(255);
  m.ellipse(200, 200, 300, 300);

  img.mask(m);
}

function draw() {
  background(255);

  imageMode(CENTER);
  image(img, 200, 200, 300, 300);

  fill(0, 100, 255, 20);
  ellipse(random(width), random(height), 50);

  fill(255, 0, 150, 20);
  ellipse(random(width), random(height), 60);

  fill(0);

  imageMode(CORNER);
  textSize(25);
  textAlign(CENTER);
  text("Cookie", 200, 370);
}