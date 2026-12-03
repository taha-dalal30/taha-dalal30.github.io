function setup() {
  createCanvas(600, 600);
}

let xpos = 350
let ypos = 350
let diameter = 20


function draw() {
  background(220);

  xpos = constrain(xpos, 0+diameter/2, 600-diameter/2)
  ypos = constrain(ypos, 0+diameter/2, 600-diameter/2)
  noStroke()
  fill("white")

  circle(xpos, ypos, diameter)


    if (keyIsDown(RIGHT_ARROW)) {
    xpos += 5
  }

    if (keyIsDown(LEFT_ARROW)) {
    xpos -= 5
  }

  if (keyIsDown(DOWN_ARROW)) {
    ypos += 5
  }

    if (keyIsDown(UP_ARROW)) {
    ypos -= 5
  }
  
  fill("#6b5700")
  rect(100, 400, 100, 10)
  rect(325, 350, 60, 10)
  rect(200, 180, 100, 10)
  rect(100, 400, 100, 10)
}