/* global stroke fill strokeWeight rect createCanvas background Player Animal Camera Rock mouseX mouseY */

var WINDOW_WIDTH = 960;
var WINDOW_HEIGHT = 720;
var WINDOW_COLOR = "#90A959";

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

function mouseClicked(event) {
  const maxSpd = player.wpnspeed;

  const dx = mouseX - (player.x - camera.x);
  const dy = mouseY - (player.y - camera.y);

  const length = Math.sqrt(dx * dx + dy * dy);

  if (length !== 0) {
    const hspeed = (dx / length) * maxSpd;
    const vspeed = (dy / length) * maxSpd;

    var rock = new Rock(player.x + player.width/2, player.y + player.height/2, hspeed, vspeed, player.wpnpower);
    gameObjects.push(rock);
  }
}

function draw() {
  update();

  background(WINDOW_COLOR);

  for(var i = 0; i < gameObjects.length; i++) {
    gameObjects[i].draw(camera);
  }
}