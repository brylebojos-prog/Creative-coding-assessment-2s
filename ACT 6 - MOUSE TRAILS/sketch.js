function setup() {
  createCanvas(400, 400);
  background(255);
}

function draw() {
  noStroke();
  fill(random(255), random(255), random(255), 150);
  ellipse(mouseX, mouseY, 25, 25);
}
