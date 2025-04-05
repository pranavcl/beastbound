/* global stroke fill strokeWeight rect createCanvas background Player */

var WINDOW_WIDTH = 960;
var WINDOW_HEIGHT = 720;

var player = new Player();

var gameObjects = [];
gameObjects.push(player);

function setup() {
  createCanvas(WINDOW_WIDTH, WINDOW_HEIGHT);
}

function update() {
  for(var i = 0; i < gameObjects.length; i++) {
    gameObjects[i].update();
  }
}

function keyPressed(event) {
  switch(event.keyCode) {
    case 65: //a
      player.keys.left = true;
      break;
    case 68: //d
      player.keys.right = true;
      break;
    case 83: //s
      player.keys.down = true;
      break;
    case 87: //w
      player.keys.up = true;
      break;
  }
}

function draw() {
  update();

  background(200);

  for(var i = 0; i < gameObjects.length; i++) {
    gameObjects[i].draw();
  }
}