let playerX = 200;
let asteroidY = 0;
let asteroidX;
let score = 0;
let lives = 3;
let state = 0;

function setup() {
  createCanvas(400, 400);
  asteroidX = random(50, 350);
}

function draw() {
  background(20);

  if (state == 0) {
    textAlign(CENTER);
    fill(255);
    textSize(30);
    text("SPACE GAME", 200, 150);
    textSize(15);
    text("Click to Start", 200, 200);
  }

  else if (state == 1) {

    fill(0, 255, 0);
    rect(playerX, 350, 40, 20);

    fill(255, 0, 0);
    ellipse(asteroidX, asteroidY, 30);

    asteroidY += 3;
    playerX = mouseX;

    if (asteroidY > 400) {
      asteroidY = 0;
      asteroidX = random(50, 350);
      score++;
    }

    if (playerX < asteroidX + 20 && playerX + 40 > asteroidX - 20 && asteroidY > 330) {
      lives--;
      asteroidY = 0;
      asteroidX = random(50, 350);
    }

    fill(255);
    textSize(15);
    text("Score: " + score, 50, 20);
    text("Lives: " + lives, 300, 20);

    if (score >= 10) {
      state = 2;
    }

    if (lives <= 0) {
      state = 3;
    }
  }

  else if (state == 2) {
    textAlign(CENTER);
    fill(0, 255, 0);
    textSize(30);
    text("YOU WIN", 200, 200);
  }

  else if (state == 3) {
    textAlign(CENTER);
    fill(255, 0, 0);
    textSize(30);
    text("GAME OVER", 200, 200);
  }
}

function mousePressed() {
  if (state == 0) {
    state = 1;
  } else {
    score = 0;
    lives = 3;
    asteroidY = 0;
    state = 0;
  }
}