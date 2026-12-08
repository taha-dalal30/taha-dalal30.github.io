function setup() {
  createCanvas(600, 700);
  spawnEnemy();
}



function spawnEnemy() {

  let randomRoad = floor(random(roadPositions.length));



  const enemyBlue = {
    x: roadPositions[randomRoad] + 25,
    y: -60,
    speed: random(3, 6),
    color: random(["blue", "green", "yellow", "orange", "purple"])
  };

  enemies.push(enemyBlue);
}

let roadPositions = [145, 250, 355];
let currentroad = 1;

let playerX = 275;
let playerY = 550;

let enemies = [];
let enemySpawn = 0;

let gameOver = false;


function draw() {
  background(220);

  noStroke();
  fill("#9b9b9b");
  rect(145, 0, 100, 700);
  rect(250, 0, 100, 700);
  rect(355, 0, 100, 700);
  fill("#f52222");
  rect(playerX, playerY, 50, 60);

  for (let enemy of enemies) {
    fill(enemy.color);
    rect(enemy.x, enemy.y, 50, 60);
    enemy.y += enemy.speed;
  }
  enemySpawn += 1;

  if (enemySpawn > 60) {
    spawnEnemy();
    enemySpawn = 0;
  }

  for (let i = enemies.length - 1; i >= 0; i--) {
    if (enemies[i].y > 700) {
      enemies.splice(i, 1);
    }
  }

}

function keyPressed() {

  if (keyCode === 39 && currentroad < 2) {
    currentroad++;
  }

  if (keyCode === 37 && currentroad > 0) {
    currentroad--;
  }

  playerX = roadPositions[currentroad] + 25;
}