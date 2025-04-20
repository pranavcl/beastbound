/* global mySounds soundFormats loadSound LAYERS CENTER image color lerpColor map distance WINDOW_WIDTH BLOCK_SIZE noStroke stroke fill strokeWeight rect loadImage createCanvas background Player Animal Camera Rock mouseX mouseY shootBullet Ammo gameState frameRate text textSize GameOver animalsKilled score rocksThrown weaponsUnlocked enemiesUnlocked maxArmor frameCount, Crafting WINDOW_WIDTH WINDOW_HEIGHT WINDOW_COLOR Alert ALERTS images loadFont textFont exp Resource textAlign LEFT RIGHT BASELINE BASIC_MAP Tile*/

var player, camera, ammo, crafting, alert, resource;

var gameObjects;
var tiles;

var gameOver = new GameOver();

var regionArray = ["Plains", "Desert", "Forest", "Tundra", "Underworld"];
var inventoryArray = ["Timber", "Leaves", "Leather", "Rope", "Springs", "Metal Scraps"];

var paused = false;

var keys = {
  left: false,
  right: false,
  up: false,
  down: false,
  enter: false
};

// var mySounds = {};

function preload(){
  // ================ IMAGES ================
  
  images.kenny_sf = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_stand_forward.png?1743844513814");
  images.kenny_sb = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_stand_backward.png?1743844502575");
  images.kenny_sr = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_stand_right.png?1743844523089");
  images.kenny_sl = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_stand_left.png?1743844518440");
  
  images.kenny_wf = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_walking_forward.gif?1743847448200");
  images.kenny_wl = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_walking_left.gif?1743847458033");
  images.kenny_wr = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_walking_right.gif?1743847463340");
  images.kenny_wb = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_walking_backward.gif?1743847437329");
  images.monkey_anim = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/goofy_monkey.gif?1743849538046");
  
  images.basic_tileset = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/basic_tileset.png?v=1744007138775");
  images.layer1_tileset = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Tileset1.png?v=1744055725350");
  images.layer2_tileset = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Tileset2.png?v=1744055733709");
  images.layer3_tileset = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Tileset3.png?v=1744055739783");
  images.layer4_tileset = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Tileset4.png?v=1744055747586");
  images.layer5_tileset = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Tileset5.png?v=1744055754827");
  images.layer6_tileset = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/tileset6.png?v=1744055761217");
  
  images.heart = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/heart.png?v=1744050629874");
  images.armor = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/armor.png?v=1744050838731");
  images.stamina = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/stamina%20(2).png?v=1744052712136");
  images.exp = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/exp.png?v=1744052992524");
  
  images.crafting = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Craft_workshop.png?v=1744054391156");
  
  images.bunch1 = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/bunch%20of%20rock1.png?v=1744054803120");
  images.bunch2 = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/bunch%20of%20rock2.png?v=1744054810094");
  images.bunch3 = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/bunch%20of%20rock3.png?v=1744054817088");
  
  images.map00 = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/00.png?v=1744059476759");
  images.map01 = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/01.png?v=1744059491538");
  images.map10 = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/10.png?v=1744059501470");
  images.map11 = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/11.png?v=1744059511489");
  
  images.bunch = [images.bunch1, images.bunch2, images.bunch3];
  
  images.timber = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Timber.png?v=1744062077580");
  images.leaf = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Leaf.png?v=1744062086291");
  images.leather = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Leather.png?v=1744062094723");
  images.rope = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/rope.png?v=1744062580516");
  images.spring = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Spring.png?v=1744062101140");
  images.metal_scraps = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/metal_scraps.png?v=1744062107999");
  
  images.rock1 = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/throwingrock.png?v=1744062684109");
  images.rock2 = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/throwingrock2.png?v=1744062693432");
  images.rock3 = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/throwingrock3.png?v=1744062704747");
  
  images.berry = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/berry.png?v=1744063300874");
  
  images.rocks = [images.rock1, images.rock2, images.rock3];
  
  images.resources = [images.timber, images.leaf, images.leather, images.rope, images.spring, images.metal_scraps];
  
  images.camel_right = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/camel_right.png?v=1744064594405");
  images.camel_left = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/camel_left.png?v=1744064602054");
  
  images.jaguar_right = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/jaguar_right.png?v=1744064940820");
  images.jaguar_left = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/jaguar_left.png?v=1744064931914");
  
  images.bear_right = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Polarbear_right.gif?v=1744065209055");
  images.bear_left = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Polarbear_left.gif?v=1744065229511");
  
  images.scorpion_right = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Scorpian_right.gif?v=1744065277090");
  images.scorpion_left = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Scorpian_left.gif?v=1744065281453");
  
  // ================ SOUNDS ================
  
  soundFormats("mp3", "wav");
  mySounds.pause = loadSound("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/ui_switching_options.mp3?v=1744067811849");
  mySounds.crafting = loadSound("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/crafting_sound.mp3?v=1744965542753");
  mySounds.rock_pickup = loadSound("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/picking_rocks.mp3?v=1744965696795");
  mySounds.item_pickup = loadSound("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Item%20Pick%20up.mp3?v=1744965735684");
  mySounds.rock_throw = loadSound("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/throw_stone.wav?v=1744965866405");
  mySounds.getting_hit = loadSound("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/getting_hit.wav?v=1744965938631");
  mySounds.hitting_animal = loadSound("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/hitting_animal.mp3?v=1744966006286");
  mySounds.killing_animal = loadSound("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/killing_animal.mp3?v=1744966031169");
  
  mySounds.grassWalk = loadSound("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/walking_grass.mp3?v=1744966711383");
  mySounds.desertWalk = loadSound("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/sand-walk-106366.mp3?v=1744966746577");
  mySounds.snowWalk = loadSound("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/walking_on_snow.mp3?v=1744966773707");
  mySounds.underworldWalk = loadSound("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/walking_underworld.mp3?v=1744966795382");
  
  mySounds.bgm = loadSound("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/s1.wav?v=1744966171225");
}

function generateMap() {
  // Ground Layer
  
  var lines = BASIC_MAP.split("\n");
  //console.log(lines.length);
  for(var i = 0; i < lines.length; i++) {
    var subArr = lines[i].split(",");
    //console.log(subArr.length);
    
    for(var j = 0; j < subArr.length; j++) {
      if(parseInt(subArr[j]) == -1) continue;
      
      tiles.push(new Tile(j*32, i*32, parseInt(subArr[j]), 0));
      //if(parseInt(subArr[j]) != 5 && parseInt(subArr[j]) != 33 && parseInt(subArr[j]) != 21 && parseInt(subArr[j]) != 8 && parseInt(subArr[j]) != 7) console.log(i + "," + j + "," + subArr[j])
    }
  }
  
  // Layers 1-6
  
  for(var i = 0; i < 6; i++) {
    var lines = LAYERS[i].split("\n");
    for(var i = 0; i < lines.length; i++) {
      var subArr = lines[i].split(",");
      for(var j = 0; j < subArr.length; j++) {
        if(parseInt(subArr[j]) == -1) continue;

        tiles.push(new Tile(j*32, i*32, parseInt(subArr[j]), i+1));
      }
    }
  }
  
}

function startGame() {
  if(!mySounds.bgm.isPlaying()) {
    mySounds.bgm.setLoop(true);
    mySounds.bgm.play();
  }
  
  setInterval(cleanup, 1000*60);
  gameObjects = [];
  tiles = [];
  
  player = new Player(330*BLOCK_SIZE, 317*BLOCK_SIZE);
  camera = new Camera();
  
  //animal = new Animal(0, 0, "Wild Monkey");
  ammo = new Ammo(player.x - 10*BLOCK_SIZE, player.y + 4*BLOCK_SIZE);
  alert = new Alert();
  crafting = new Crafting(player.x + 5*BLOCK_SIZE, player.y + 5*BLOCK_SIZE);
  //resource = new Resource(200, 200, 0);
  
  // generateMap();
  
  gameObjects.push(ammo);
  //gameObjects.push(resource);
  //gameObjects.push(animal);
  gameObjects.push(player);
  gameObjects.push(crafting);
  gameObjects.push(camera);
  
  ALERTS = [{msg: "WASD to move, LMB to shoot, SHIFT to sprint, 1-6 to switch weapons", timer: 0, expiry: 3, priority: 1, id: "tips"}];
  
  animalsKilled = 0;
  score = 0;
  exp = 0;
  rocksThrown = 0;
  weaponsUnlocked = 0;
  enemiesUnlocked = 0;
  maxArmor = 0;
  frameCount = 0;
  
  textSize(12);
  
  gameState = "game";
}

function cleanup() {
  for(var i = 0; i < gameObjects.length; i++) {
    if(gameObjects[i].type === "Throwing Rock" && gameObjects[i].moving === false)
      gameObjects.splice(i, 1);
  }
  
  if(gameObjects.length > 200) {
    gameObjects.splice(99,199);
  }
}

function setup() {
  var cnv = createCanvas(WINDOW_WIDTH, WINDOW_HEIGHT);
  var ctx = cnv.drawingContext;
  ctx.willReadFrequently = true;
  frameRate(60);
  gameState = "start";
  
  var font = loadFont("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Inter_18pt-Regular.ttf?v=1743851672546");
  textFont(font);
}

function update() {
  if(gameState === "game") {
    if(!paused) {
      player.keys = keys;
      camera.keys = keys;

      for(var i = 0; i < gameObjects.length; i++) {
        gameObjects[i].update(gameObjects, player);
      }
       
    alert.update();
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
    case 16: // shift
      keys.shift = true;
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
    case 69: //e
      if(!paused)
      crafting.craft(player);
      break;
    case 16: // shift
      keys.shift = false;
      break;
    case 27:
      paused = !paused;
      mySounds.pause.play();
      break;
    case 49: // 1
      if(!paused)
        player.weapon = "Hands";
        break;
    case 50: // 2
      if(!paused && weaponsUnlocked >= 1)
        player.weapon = "Basic Slingshot";
        break; 
    case 51: // 3
      if(!paused && weaponsUnlocked >= 2)
        player.weapon = "Improved Slingshot";
        break;
    case 52: //4
      if(!paused && weaponsUnlocked >= 3)
        player.weapon = "Pump-Action Slingshot";
        break;
    case 53: //5
      if(!paused && weaponsUnlocked >= 4)
        player.weapon = "Rock Thrower";
        break;
    case 54: //6
      if(!paused && weaponsUnlocked >= 5)
        player.weapon = "Rock Minigun";
        break;
  }
}


function mouseClicked(event) {
  if(gameState == "start") {
    startGame();
  }
  
  if(!paused && gameState == "game")
    shootBullet(player, gameObjects, camera);
}

function draw() {
  update();
  
  if(gameState == "start") {
    background("#54426B");
    fill(255);
    textSize(25);
    textAlign(CENTER, CENTER);
    text("Click here to start game", 960/2, 720/2);
  }

  if(gameState == "game") {
    background(255);
    
    image(images.map00, 0 - camera.x, 0 - camera.y);
    image(images.map01, 0 - camera.x, 10080 - camera.y);
    image(images.map10, 10080 - camera.x, 0 - camera.y);
    image(images.map11, 10080 - camera.x, 10080 - camera.y);

    for(var i = 0; i < tiles.length; i++) {
      if(tiles[i].x - camera.x >= -BLOCK_SIZE && tiles[i].x - camera.x <= WINDOW_WIDTH + BLOCK_SIZE && tiles[i].y - camera.y >= -BLOCK_SIZE && tiles[i].y - camera.y <= WINDOW_HEIGHT + BLOCK_SIZE)
        tiles[i].draw(camera);
    }
        
    for(var i = 0; i < gameObjects.length; i++) {
      if(gameObjects[i].x - camera.x > -200 && gameObjects[i].x - camera.x < WINDOW_WIDTH + 200 && gameObjects[i].y - camera.y > -200 && gameObjects[i].y - camera.y < WINDOW_HEIGHT + 200)
        gameObjects[i].draw(camera);
    }
    
    // =================== DRAW HUD ===================
    
    fill(0);
    noStroke();
    textSize(14);
    // text("X: " + player.x + " | Y: " + player.y + "\nRegion: " + player.region + " (" + regionArray[player.region] + ")" + "\n\nEXP: " + exp + "\nHP: " + player.hp + "\nArmor: " + player.armor + "\nStamina: " + parseInt(player.stamina) + "\n\nWeapon: " + player.weapon + "\nWeapon Ammo: " + player.wpnammo + ((player.wpnammo <= 0) ? "  (YOU'RE OUT OF AMMO!)" : "") + "\nWeapon Power: " + player.wpnpower + "\nWeapon Speed: " + player.wpnspeed + "\nWeapon Cooldown: " + player.wpncooldown + "\nWeapon Damage: " + player.wpndmg, 10, 20);
    text("X: " + player.x + " | Y: " + player.y + "\nRegion: " + player.region + " (" + regionArray[player.region] + ")" + "\n\nWeapon: " + player.weapon + "\nWeapon Ammo: " + player.wpnammo + ((player.wpnammo <= 0) ? "  (YOU'RE OUT OF AMMO!)" : "") + "\nWeapon Power: " + player.wpnpower + "\nWeapon Speed: " + player.wpnspeed + "\nWeapon Cooldown: " + player.wpncooldown + "\nWeapon Damage: " + player.wpndmg, 10, 20);

    
    // DRAW EXP TEXT
    
    textSize(BLOCK_SIZE-4);
    
    stroke(0);
    strokeWeight(2);
    fill(255);
    text("LEVEL: " + parseInt(score/100 + 1) + " | EXP: " + exp, BLOCK_SIZE*2, WINDOW_HEIGHT - BLOCK_SIZE*5.5);
    image(images.exp, 8, WINDOW_HEIGHT - BLOCK_SIZE*6.5, BLOCK_SIZE*1.5, BLOCK_SIZE*1.5)

    // DRAW HEALTH BAR
    
    noStroke();
    fill(0);
    rect(BLOCK_SIZE*2, WINDOW_HEIGHT - BLOCK_SIZE*5 + 4, BLOCK_SIZE*12, BLOCK_SIZE);
    
    image(images.heart, 8, WINDOW_HEIGHT - BLOCK_SIZE*5 - 4, BLOCK_SIZE*1.5, BLOCK_SIZE*1.5);
    
    var green = color("#7DDA58");
    var yellow = color("#FFDE59");
    var red = color("#E4080A");

    var healthPercentage = player.hp / 100;
    var currentColor;

    if (player.hp > 50) {
      currentColor = lerpColor(yellow, green, map(player.hp, 51, 100, 0, 1));
    } else {
      currentColor = lerpColor(red, yellow, map(player.hp, 0, 50, 0, 1));
    }
    
    fill(currentColor);
    rect(BLOCK_SIZE*2 + 4, WINDOW_HEIGHT - BLOCK_SIZE*5 + 8, (player.hp/100)*(BLOCK_SIZE*12) - 8, BLOCK_SIZE - 8);
    
    // DRAW ARMOR BAR
    
    noStroke();
    fill(0);
    rect(BLOCK_SIZE*2, WINDOW_HEIGHT - BLOCK_SIZE*3, BLOCK_SIZE*12, BLOCK_SIZE);
    
    image(images.armor, 8, WINDOW_HEIGHT - BLOCK_SIZE*3 - 8, BLOCK_SIZE*1.5, BLOCK_SIZE*1.5);
    
    fill("#FFFFFF");
    rect(BLOCK_SIZE*2 + 4, WINDOW_HEIGHT - BLOCK_SIZE*3 + 4, (player.armor != 0) ? ((player.armor/100)*(BLOCK_SIZE*12) - 8) : 0, BLOCK_SIZE - 8);
    
    // DRAW STAMINA BAR
    
    noStroke();
    fill(0);
    rect(BLOCK_SIZE*2, WINDOW_HEIGHT - BLOCK_SIZE - 8, BLOCK_SIZE*12, BLOCK_SIZE);
    
    image(images.stamina, 8, WINDOW_HEIGHT - BLOCK_SIZE - 16, BLOCK_SIZE*1.5, BLOCK_SIZE*1.5);
    
    fill("#81E4DA");
    rect(BLOCK_SIZE*2 + 4, WINDOW_HEIGHT - BLOCK_SIZE - 4, (player.stamina/100)*(BLOCK_SIZE*12) - 8, BLOCK_SIZE - 8);
    
    fill(0);
    textSize(18);
    
    var inventory = "Inventory\n\n";
    
    fill(0, 0, 0, 140);
    rect(760, 0, 200, 200);
    
    fill(255);
    
    for(var i = 0; i < player.inventory.length; i++) {
      inventory += inventoryArray[i] + " x" + player.inventory[i] + "\n";
    }
    
    textAlign(RIGHT, BASELINE);
    text(inventory, 950, 20);
    textAlign(LEFT, BASELINE);
    textSize(12);
    
    alert.draw();
    
    if(paused) {
      fill(0, 0, 0, 150);
      rect(0, 0, WINDOW_WIDTH, WINDOW_HEIGHT);
      fill(255);
      textAlign(CENTER, CENTER);
      textSize(18);
      text("Paused", WINDOW_WIDTH/2, WINDOW_HEIGHT/2);
      textAlign(LEFT, BASELINE);
    }
  }
  else if(gameState == "game_over") {
    gameOver.draw();
  }
}

document.onblur = function() {
  paused = true;
  keys = {
    left: false,
    right: false,
    up: false,
    down: false,
    enter: false,
    shift: false
  };
}