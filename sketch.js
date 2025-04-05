/* global stroke fill strokeWeight rect createCanvas background Player Animal Camera */

var WINDOW_WIDTH = 960;
var WINDOW_HEIGHT = 720;

var player, animal, camera;

var gameObjects = [];

var keys = {
  left: false,
  right: false,
  up: false,
  down: false
};

function setup() {
  createCanvas(WINDOW_WIDTH, WINDOW_HEIGHT);
  
  player = new Player(WINDOW_WIDTH/2 - 16, WINDOW_HEIGHT/2 - 16);
  camera = new Camera(0, 0);
  animal = new Animal(300, 300);
  
  gameObjects.push(camera);
  gameObjects.push(player);
  gameObjects.push(animal);
}

function update() {
  player.keys = keys;
  camera.keys = keys;
  
  for(var i = 0; i < gameObjects.length; i++) {
    gameObjects[i].update();
  }
}

function keyPressed(event) {
  switch(event.keyCode) {
    case 65: //a
      keys.left = true;
      break;
    case 68: //d
      keys.right = true;
      break;
    case 83: //s
      keys.down = true;
      break;
    case 87: //w
      keys.up = true;
      break;
  }
}

function keyReleased(event) {
  switch(event.keyCode) {
    case 65: //a
      keys.left = false;
      break;
    case 68: //d
      keys.right = false;
      break;
    case 83: //s
      keys.down = false;
      break;
    case 87: //w
      keys.up = false;
      break;
  }
}

function draw() {
  update();

  background(200);

  for(var i = 0; i < gameObjects.length; i++) {
    gameObjects[i].draw(camera);
  }
}