function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(0);

  fill(0, 255, 0);
  ellipse(200, 220, 180, 200);

  fill(0, 255, 0);
  rect(195, 90, 10, 40);
  ellipse(200, 80, 20, 20);
  ellipse(185, 75, 10, 10);
  ellipse(215, 75, 10, 10);

  fill(0);
  ellipse(170, 200, 30, 20);
  ellipse(230, 200, 30, 20);

  fill(255);
  ellipse(165, 200, 8, 8);
  ellipse(225, 200, 8, 8);

  fill(0);
  arc(200, 250, 60, 30, 0, PI);
}