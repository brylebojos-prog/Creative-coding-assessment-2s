function setup() {
  createCanvas(400, 400);
  textAlign(CENTER, CENTER);
  textSize(50);
}

function draw() {
  background(255);

  fill(random(255), 0, random(255));
  text("HELLO", 200, 200);
}