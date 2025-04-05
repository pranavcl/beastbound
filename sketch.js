/* global stroke fill strokeWeight rect loadImage createCanvas background Player Animal Camera Rock mouseX mouseY shootBullet Ammo gameState frameRate text textSize GameOver animalsKilled score rocksThrown weaponsUnlocked enemiesUnlocked maxArmor frameCount, Crafting WINDOW_WIDTH WINDOW_HEIGHT WINDOW_COLOR Alert*/

var player, animal, camera, ammo, crafting, alert;

var gameObjects;

var gameOver = new GameOver();

var keys = {
  left: false,
  right: false,
  up: false,
  down: false,
  enter: false
};



function startGame() {
  gameObjects = [];
  
  player = new Player(WINDOW_WIDTH/2 - 24, WINDOW_HEIGHT/2 - 24);
  camera = new Camera(0, 0);
  animal = new Animal(0, 0, "Wild Monkey");
  ammo = new Ammo(100, 600);
  alert = new Alert();
  crafting = new Crafting(500, 600);
  
  gameObjects.push(camera);
  gameObjects.push(animal);
  gameObjects.push(ammo);
  gameObjects.push(crafting);
  gameObjects.push(player);
  gameObjects.push(alert);
  
  animalsKilled = 0;
  score = 0;
  rocksThrown = 0;
  weaponsUnlocked = 0;
  enemiesUnlocked = 0;
  maxArmor = 0;
  frameCount = 0;
  
  textSize(12);
  
  gameState = "game";
}

function setup() {
  createCanvas(WINDOW_WIDTH, WINDOW_HEIGHT);
  frameRate(60);
  startGame();
}

function update() {
  if(gameState === "game") {
      player.keys = keys;
      camera.keys = keys;

      for(var i = 0; i < gameObjects.length; i++) {
        gameObjects[i].update(gameObjects);
    }
  }
  if(gameState === "game_over") {
    gameOver.keys = keys;
    gameOver.update();
  }
}

function keyPressed(event) {
  keys.pressed = true;
  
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
    case 13: //enter
      keys.enter = true;
      break;
  }
}

function keyReleased(event) {
  keys.pressed = false;
  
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
    case 13: //enter
      keys.enter = false;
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
  else if(gameState == "game_over") {
    gameOver.draw();
  }
}