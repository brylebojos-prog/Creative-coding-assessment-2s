let sound;
let wave = 0;

function preload() {
  sound = loadSound("hello there.mp3");
}

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(10, 60, 55);

  let vol = sound.isPlaying() ? sound.getLevel() : 0.3;

  stroke(255, 40);
  strokeWeight(1);

  for (let x = 0; x < width; x += 25) {
    line(x, 0, x, height);
  }

  for (let y = 0; y < height; y += 25) {
    line(0, y, width, y);
  }

  noFill();
  stroke(0, 255, 200);
  strokeWeight(3);

  beginShape();

  for (let x = 0; x <= width; x += 8) {
    let y =
      height / 2 +
      (noise(x * 0.05, wave) - 0.5) *
      map(vol, 0, 1, 30, 200);

    vertex(x, y);
  }

  endShape();

  fill(255, 180);
  noStroke();

  for (let i = 0; i < 5; i++) {
    rect(random(width), random(height / 2), 12, 12);
  }

  fill(0, 150, 255);
  rect(0, height - 40, width, 40);

  wave += 0.08;

  fill(255);
  textAlign(CENTER);
  textSize(24);
  textStyle(BOLD);
  text("HELLO THERE", width / 2, 40);
}

function mousePressed() {
  if (!sound.isPlaying()) {
    sound.play();
  }
}