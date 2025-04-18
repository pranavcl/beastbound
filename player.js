/* global mySounds resourceArray mouseIsPressed isInside MAP_SIZE BLOCK_SIZE stroke fill strokeWeight rect createCanvas background loadImage image noStroke text mouseX mouseY Rock frameRate isColliding frameRate gameState score rocksThrown maxArmor timePassed timePassedMins timePassedSecs frameCount setAlert removeAlert images Animal WINDOW_WIDTH distance Ammo Resource exp Berry*/

var regionBounds = [
  [[232, 239, 409, 400]], 
  [[140, 144, 508, 238], [140, 238, 231, 487], [232, 401, 508, 487], [410, 400, 508, 238]], 
  [[315, 0, 629, 144], [629, 144, 508, 322]], [[314, 0, 0, 144], [0, 144, 139, 487]],
  [[0, 488, 630, 630], [509, 324, 630, 487]]
];

var cooldowns = [5, 5, 5, 5, 5];

function Player(x, y) {
  this.x = x;
  this.y = y;
  this.id = "Player";
  this.facing = "forward"; // "forward", "left", "right", "backward"
  this.isMoving = false;
  this.width = 48;
  this.height = 48;
  this.hspd = 0;
  this.vspd = 0;
  this.hp = 100;
  this.armor = 0;
  this.stamina = 100;
  this.sprintModifier = 1;
  this.wpncooldowntimer = frameRate();
  this.wpnammo = 0;
  this.inventory = [0, 0, 0, 0, 0, 0];
  
  this.walksoundtimer = 0;
  
  this.region = 0;
  this.regiontimer = 0;
  this.regioncooldown = 5;
  this.regionx1 = 0;
  this.regiony1 = 0;
  this.regionx2 = 0;
  this.regiony2 = 0;
  
  this.walkSounds = [mySounds.grassWalk, mySounds.desertWalk, mySounds.grassWalk, mySounds.snowWalk, mySounds.underworldWalk];
  
  this.keys = {
    left: false,
    right: false,
    up: false,
    down: false
  };
  
  this.weapon = "Hands";

  this.update = function(gameObjects) {
    this.regiontimer++;
    this.walksoundtimer++;
    
    if(this.regiontimer > this.regioncooldown*frameRate()) {
      generateMobAmmoResource(gameObjects, this);
      this.regiontimer = 0;
    }
    
    if(this.walksoundtimer > 3*frameRate()) {
      this.walkSounds[this.region].play();
      this.walksoundtimer = 0;
    }
    
    // World Boundary check
    
    if(this.x < 0) this.x = 0;
    if(this.x > ((MAP_SIZE-2)*BLOCK_SIZE)) this.x = ((MAP_SIZE-2)*BLOCK_SIZE);
    if(this.y < 0) this.y = 0;
    if(this.y > ((MAP_SIZE-2)*BLOCK_SIZE)) this.y = ((MAP_SIZE-2)*BLOCK_SIZE);
    
    this.isMoving = (this.hspd !== 0 || this.vspd !== 0);
    
    if(this.keys.left && !this.keys.right) {
      this.facing = "left";
    }
    else if(this.keys.right && !this.keys.left) {
      this.facing = "right";
    }
    else if(this.keys.up && !this.keys.down) {
      this.facing = "backward";
    }
    else if(this.keys.down && !this.keys.up) {
      this.facing = "forward";
    }
    // When moving diagonally, prioritizing horizontal direction
    else if(this.keys.left && this.keys.up) {
      this.facing = "left";
    }
    else if(this.keys.right && this.keys.up) {
      this.facing = "right";
    }
    
    if(this.hp <= 0) {
      gameState = "game_over";
      timePassed = frameCount/frameRate();
      timePassedMins = parseInt(timePassed/60);
      timePassedSecs = parseInt(timePassed%60);
    }
    
    maxArmor = this.armor;
    
    this.wpncooldowntimer++;
    
    if(this.weapon === "Hands") {
      this.wpnpower = 0;
      this.wpnspeed = 6;
      this.maxspd = 4;
      this.wpncooldown = 1;
      this.wpndmg = 20;
    }
    
    if(this.weapon === "Basic Slingshot") {
      this.wpnpower = 1;
      this.wpnspeed = 8;
      this.maxspd = 5;
      this.wpncooldown = 0.75;
      this.wpndmg = 25;
    }
    
    if(this.weapon === "Improved Slingshot") {
      this.wpnpower = 4;
      this.wpnspeed = 12;
      this.maxspd = 6;
      this.wpncooldown = 0.5;
      this.wpndmg = 33;
    }
    
    if(this.weapon === "Pump-Action Slingshot") {
      this.wpnpower = 4;
      this.wpnspeed = 12;
      this.maxspd = 4;
      this.wpncooldown = 0.5;
      this.wpndmg = 33;
    }
    
    if(this.weapon === "Rock Thrower") {
      this.wpnpower = 4;
      this.wpnspeed = 12;
      this.maxspd = 4;
      this.wpncooldown = 0.25;
      this.wpndmg = 25;
    }
    
    if(this.weapon === "Rock Minigun") {
      this.wpnpower = 4;
      this.wpnspeed = 12;
      this.maxspd = 3;
      this.wpncooldown = 0.01;
      this.wpndmg = 10;
    }
    
    for(var i = 0; i < regionBounds.length; i++) {
      for(var j = 0; j < regionBounds[i].length; j++) {
        if(isInside(this.x, this.y, regionBounds[i][j][0]*32, regionBounds[i][j][1]*32, regionBounds[i][j][2]*32, regionBounds[i][j][3]*32)) {
          this.region = i;
          this.regioncooldown = cooldowns[i];
          // console.log("Region changed");
        }
      }
    }
    
    if(this.keys.shift) {
      if(this.stamina > 0) {
        this.sprintModifier = 1.5;
        this.stamina -= 0.5;
        removeAlert("staminaAlert");
      } else {
        this.stamina = 0;
        this.sprintModifier = 1;
        setAlert("You're out of stamina!", 1, 1, "staminaAlert");
      }
    } else {
      this.sprintModifier = 1;
    }
    
    if(this.keys.left) this.hspd = -(this.maxspd*this.sprintModifier);
    if(this.keys.right) this.hspd = (this.maxspd*this.sprintModifier);
    
    if((!this.keys.left && !this.keys.right) || (this.keys.left && this.keys.right)) this.hspd = 0;
    
    if(this.keys.up) this.vspd = -(this.maxspd*this.sprintModifier);
    if(this.keys.down) this.vspd = (this.maxspd*this.sprintModifier);
    
    if((!this.keys.up && !this.keys.down) || (this.keys.up && this.keys.down)) this.vspd = 0;
    
    if(this.hspd == 0 && this.vspd == 0 && this.stamina < 100) this.stamina++;
    if(this.stamina > 100) this.stamina = 100;
    
    for(var i = 0; i < gameObjects.length; i++) {
      var obj = gameObjects[i];
      if(obj.useless == true) gameObjects.splice(i, 1);
      
      if(obj.id === "Ammo") {
        if(isColliding(obj, this)) {
          var rocks = parseInt(Math.random()*9+2);
          this.wpnammo += rocks;
          gameObjects.splice(i, 1);
          setAlert("+" + rocks + " rocks", 1, 1, "rocksAlert");
          removeAlert("outOfAmmoAlert");
          score += 3; exp += 3;
          
          mySounds.rock_pickup.play();
        }
      }
      
      if(obj.id === "Resource") {
        if(isColliding(obj, this)) {
          this.inventory[obj.type]++;
          gameObjects.splice(i, 1);
          setAlert("+1 " + resourceArray[obj.type], 1, 2, "resourceAlert");
          
          mySounds.item_pickup.play();
        }
      }
      
      if(obj.id === "Animal") {
        if(isColliding(obj, this) && obj.wpncooldowntimer > (obj.wpncooldown * frameRate())) {
          this.hp -= obj.wpndmg;
          obj.wpncooldowntimer = 0;
          
          mySounds.getting_hit.play();
        }
      }
      
      if(obj.id === "Berry") {
        if(isColliding(obj, this) && this.hp <= 95) {
          this.hp += 5;
          gameObjects.splice(i, 1);
          setAlert("+5 HP (consumed berry)", 1, 1, "berryAlert")
        }
      }
    }
    
    this.x += this.hspd;
    this.y += this.vspd;
  }

  this.draw = function(camera) {    
    stroke(0);
    fill(255);
    strokeWeight(1);
    if (this.isMoving) {
    // Use walking GIFs
    switch(this.facing) {
      case "left":
        image(images.kenny_wl, this.x - camera.x, this.y - camera.y,48,48);
        break;
      case "right":
        image(images.kenny_wr, this.x - camera.x, this.y - camera.y,48,48);
        break;
      case "backward":
        image(images.kenny_wb, this.x - camera.x, this.y - camera.y,48,48);
        break;
      default: // "forward" is the default
        image(images.kenny_wf, this.x - camera.x, this.y - camera.y,48,48);
    }
  } else {
    // Use standing sprites when not moving
    switch(this.facing) {
      case "left":
        image(images.kenny_sl, this.x - camera.x, this.y - camera.y,48,48);
        break;
      case "right":
        image(images.kenny_sr, this.x - camera.x, this.y - camera.y,48,48);
        break;
      case "backward":
        image(images.kenny_sb, this.x - camera.x, this.y - camera.y,48,48);
        break;
      default: // "forward" is the default
        image(images.kenny_sf, this.x - camera.x, this.y - camera.y,48,48);
    }
  }
  }
}

function shootBullet(player, gameObjects, camera) {
  if(player.wpncooldowntimer < frameRate() * player.wpncooldown)
    return;
  
  if(player.wpnammo <= 0 || (player.weapon === "Pump-Action Slingshot" && player.wpnammo < 3)) {
    setAlert("You are out of ammo!", 0.5, 10, "outOfAmmoAlert");
    return;
  }
  
  const maxSpd = player.wpnspeed;

  const dx = mouseX - (player.x - camera.x);
  const dy = mouseY - (player.y - camera.y);

  const length = Math.sqrt(dx * dx + dy * dy);

  if (length !== 0) {
    const hspeed = (dx / length) * maxSpd;
    const vspeed = (dy / length) * maxSpd;
    
    if(player.weapon === "Pump-Action Slingshot") {
      var rock1 = new Rock(player.x + player.width/2, player.y + player.height/2, hspeed, vspeed, player.wpnpower, player.wpndmg);
      var rock2 = new Rock(player.x + player.width/2, player.y + player.height/2, hspeed+1, vspeed+1, player.wpnpower, player.wpndmg);
      var rock3 = new Rock(player.x + player.width/2, player.y + player.height/2, hspeed-1, vspeed-1, player.wpnpower, player.wpndmg);
      gameObjects.push(rock1);
      gameObjects.push(rock2);
      gameObjects.push(rock3);
      player.wpnammo -= 3;
    } else {
      var rock = new Rock(player.x + player.width/2, player.y + player.height/2, hspeed, vspeed, player.wpnpower, player.wpndmg);
      gameObjects.push(rock);
      player.wpnammo--;
    }
    
    score++; exp++;
    rocksThrown++;
    
    mySounds.rock_throw.play();
  }
  
  player.wpncooldowntimer = 0;
}

function generateMobAmmoResource(gameObjects, player) {
  // mob gen
  
  var animalArray = ["Wild Monkey", "Mad Camel", "Jaguar", "Polar Bear", "Scorpion"];
  
  var randomness = parseInt(Math.random()*(regionBounds[player.region].length));
  
  player.regionx1 = regionBounds[player.region][randomness][0]*32;
  player.regiony1 = regionBounds[player.region][randomness][1]*32;
  player.regionx2 = regionBounds[player.region][randomness][2]*32;
  player.regiony2 = regionBounds[player.region][randomness][3]*32;
  
  var randomX = Math.floor(Math.random() * (player.regionx2 - player.regionx1 + 1)) + player.regionx1;
  var randomY = Math.floor(Math.random() * (player.regiony2 - player.regiony1 + 1)) + player.regiony1;
  
  if(distance(randomX, randomY, player.x, player.y) < WINDOW_WIDTH) return;
  
  var animal = new Animal(randomX, randomY, animalArray[player.region]);
  gameObjects.push(animal);
  
  do {
    randomX = Math.floor(Math.random() * (player.regionx2 - player.regionx1 + 1)) + player.regionx1;
    randomY = Math.floor(Math.random() * (player.regiony2 - player.regiony1 + 1)) + player.regiony1;
  } while (distance(randomX, randomY, player.x, player.y) < WINDOW_WIDTH);

  // Create ammo and add it to gameObjects
  var ammo = new Ammo(randomX, randomY);
  gameObjects.push(ammo);
  
  var randomX = Math.floor(Math.random() * (player.regionx2 - player.regionx1 + 1)) + player.regionx1;
  var randomY = Math.floor(Math.random() * (player.regiony2 - player.regiony1 + 1)) + player.regiony1;
  
  if(distance(randomX, randomY, player.x, player.y) < WINDOW_WIDTH) return;
  
  var resource;
  
  if(player.region === 0)
    resource = new Resource(randomX, randomY, Math.round(Math.random()));
  else
    resource = new Resource(randomX, randomY, player.region+1);
  
  gameObjects.push(resource);
  
  var randomX = Math.floor(Math.random() * (player.regionx2 - player.regionx1 + 1)) + player.regionx1;
  var randomY = Math.floor(Math.random() * (player.regiony2 - player.regiony1 + 1)) + player.regiony1;
  
  if(distance(randomX, randomY, player.x, player.y) < WINDOW_WIDTH) return;
  
  var berry = new Berry(randomX, randomY);
  
  gameObjects.push(berry);
}
