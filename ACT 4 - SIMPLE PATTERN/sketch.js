function setup() {
  createCanvas(600, 400);
  background(0);

  for (let y = 100; y <= 300; y += 100) {
    for (let x = 100; x <= 500; x += 100) {

      if (random(1) < 0.2) {
        fill(255, 0, 0);
      } else {
        fill(255);
      }

      circle(x, y, 60);
    }
  }
}