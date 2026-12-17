function setup() {
  createCanvas(600, 700);
  spawnEnemy(5);
}

function spawnEnemy(speed) {

  let randomRoad = floor(random(roadPositions.length));


  const enemyCar = {
    x: roadPositions[randomRoad] + 25,
    y: -60,
    speed: speed,
    color: random(["blue", "green", "yellow", "orange", "purple"])
  };

  enemies.push(enemyCar);
}

let roadPositions = [40, 145, 250, 355, 460];
let currentroad = 2;

let playerX = 275;
let playerY = 550;

let enemies = [];
let enemySpawn = 0;

let score = 0;
let gameOver = false;


function draw() {

  if (gameOver) {
    fill("#151515");
    stroke("#e32636");
    strokeWeight(4);
    rect(100, 275, 400, 190, 20);

    noStroke();
    fill("red");
    textSize(50);
    textAlign(CENTER);
    text("GAME OVER", 300, 350);
    fill("white");
    textSize(30);
    text("click anywhere to play again", 300, 400);
    return;
  }
  background(220);

  noStroke();
  fill("#9b9b9b");
  rect(40, 0, 100, 700);
  rect(145, 0, 100, 700);
  rect(250, 0, 100, 700);
  rect(355, 0, 100, 700);
  rect(460, 0, 100, 700);
  fill("#f52222");
  rect(playerX, playerY, 50, 60);

  for (let enemy of enemies) {
    fill(enemy.color);
    rect(enemy.x, enemy.y, 50, 60);
    enemy.y += enemy.speed;

    if (
      playerX < enemy.x + 50 &&
      playerX + 50 > enemy.x &&
      playerY < enemy.y + 60 &&
      playerY + 60 > enemy.y
    ) {
      gameOver = true;
    }
  }

  fill("black");
  textSize(25);
  textAlign(LEFT);
  text("Score: " + score, 20, 35);


  enemySpawn += 1;

  if (enemySpawn > 15) {
    spawnEnemy(random(10, 12));
    enemySpawn = 0;
  }

  for (let i = enemies.length - 1; i >= 0; i--) {
    if (enemies[i].y > 700) {
      score++;
      enemies.splice(i, 1);
    }
  }


}

function keyPressed() {

  if (gameOver) {
    return;
  }

  if ((keyCode === 39 || keyCode === 68) && currentroad < 4) {
    currentroad++;
  }

  if ((keyCode === 37 || keyCode === 65) && currentroad > 0) {
    currentroad--;
  }

  playerX = roadPositions[currentroad] + 25;


}

function mousePressed() {
  if (gameOver) {
    gameOver = false;
    enemySpawn = 0;
    currentroad = 2;
    enemies = [];
    playerX = 275;
    score = 0;
  }
}