function setup() {
  createCanvas(600, 700);
}

let xpos = 275;
let ypos = 550;


function draw() {
  background(220);
  noStroke();
  fill("#9b9b9b");
  rect(145, 0, 100, 700);
  rect(250, 0, 100, 700);
  rect(355, 0, 100, 700);
  fill("#f52222");
  rect(xpos, ypos, 50, 60);
}