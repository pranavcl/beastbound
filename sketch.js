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
  /*var maxSpd = 8;
  
  var angle = Math.atan2(mouseY - player.y, mouseX - player.x) / Math.PI * 180;
  
  console.log(angle);
  
  var hspeed = Math.cos(angle/180*Math.PI)*maxSpd;
  var vspeed = Math.sin(angle/180*Math.PI)*maxSpd;

  var rock = new Rock(player.x, player.y, hspeed, vspeed);
  gameObjects.push(rock);*/
  
  const desiredSpeed = 8; // Set the speed of the rock

  // Calculate direction vector
  const dx = mouseX - player.x;
  const dy = mouseY - player.y;

  // Calculate magnitude (length) of the vector
  const length = Math.sqrt(dx * dx + dy * dy);

  // Normalize the direction vector and scale it by desired speed
  const hspeed = (dx / length) * desiredSpeed;
  const vspeed = (dy / length) * desiredSpeed;

  // Create a new rock with the calculated speeds
  var rock = new Rock(player.x, player.y, hspeed, vspeed);
  gameObjects.push(rock);
}

function draw() {
  update();

  background(WINDOW_COLOR);

  for(var i = 0; i < gameObjects.length; i++) {
    gameObjects[i].draw(camera);
  }
}