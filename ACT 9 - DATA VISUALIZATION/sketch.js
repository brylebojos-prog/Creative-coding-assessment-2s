let table;

function preload() {
  table = loadTable('data.csv', 'csv', 'header');
}

function setup() {
  createCanvas(500, 400);
}

function draw() {
  background(240);
  
  let rowCount = table.getRowCount();
  let barWidth = width / rowCount;

  for (let i = 0; i < rowCount; i++) {
    let name = table.getString(i, 'Name');
    let score = table.getNum(i, 'Score');

    let x = i * barWidth;
    let h = map(score, 0, 40, 0, height - 50);

    fill(100, 150, 200);
    rect(x, height - h, barWidth - 10, h);

    fill(0);
    textAlign(CENTER);
    text(name, x + barWidth / 2, height - 5);
  }
}