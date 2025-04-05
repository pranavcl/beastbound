/* global stroke fill strokeWeight rect createCanvas background Player Animal Camera Rock mouseX mouseY shootBullet Ammo gameState */

var WINDOW_WIDTH = 960;
var WINDOW_HEIGHT = 720;
var WINDOW_COLOR = "#90A959";

var player, animal, camera, ammo;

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
  animal = new Animal(0, 0, "Wild Monkey");
  ammo = new Ammo(100, 600);
  
  gameObjects.push(camera);
  gameObjects.push(animal);
  gameObjects.push(ammo);
  gameObjects.push(player);
}

function update() {
  if(gameState === "game") {
      player.keys = keys;
      camera.keys = keys;

      for(var i = 0; i < gameObjects.length; i++) {
        gameObjects[i].update(gameObjects);
    }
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


function mouseClicked(event) {
  shootBullet(player, gameObjects, camera);
}

function draw() {
  update();

  if(gameState == "game") {
    background(WINDOW_COLOR);

    for(var i = 0; i < gameObjects.length; i++) {
      gameObjects[i].draw(camera);
    }
  }
}