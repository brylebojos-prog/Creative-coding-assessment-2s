function setup() {
  createCanvas(400, 400);
  background(255);
  angleMode(DEGREES);
}

function draw() {
  translate(mouseX, mouseY);
  rotate(frameCount);

  stroke(random(255), random(255), random(255));
  noFill();

  ellipse(0, 0, 40, 40);
  ellipse(20, 0, 40, 40);
  ellipse(-20, 0, 40, 40);
}

function mousePressed() {
  background(255);
}