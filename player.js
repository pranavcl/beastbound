/* global stroke fill strokeWeight rect createCanvas background loadImage image noStroke text mouseX mouseY Rock frameRate isColliding frameRate gameState score rocksThrown maxArmor timePassed timePassedMins timePassedSecs frameCount setAlert ALERT ALERTEXPIRY ALERTTIMER*/

var kenny_sf,kenny_sb,kenny_sr,kenny_sl;
let kenny_wf, kenny_wl, kenny_wr, kenny_wb;

function preload(){
  kenny_sf = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_stand_forward.png?1743844513814");
  kenny_sb = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_stand_backward.png?1743844502575");
  kenny_sr = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_stand_right.png?1743844523089");
  kenny_sl = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_stand_left.png?1743844518440");
  
  kenny_wf = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_walking_forward.gif?1743847448200");
  kenny_wl = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_walking_left.gif?1743847458033");
  kenny_wr = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_walking_right.gif?1743847463340");
  kenny_wb = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/Kenny_walking_backward.gif?1743847437329");
}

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
  this.wpncooldowntimer = frameRate();
  this.wpnammo = 0;
  this.keys = {
    left: false,
    right: false,
    up: false,
    down: false
  };
  
  this.weapon = "Hands";

  this.update = function(gameObjects) {
    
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
    
    if(this.keys.left) this.hspd = -this.maxspd;
    if(this.keys.right) this.hspd = this.maxspd;
    
    if((!this.keys.left && !this.keys.right) || (this.keys.left && this.keys.right)) this.hspd = 0;
    
    if(this.keys.up) this.vspd = -this.maxspd;
    if(this.keys.down) this.vspd = this.maxspd;
    
    if((!this.keys.up && !this.keys.down) || (this.keys.up && this.keys.down)) this.vspd = 0;
    
    for(var i = 0; i < gameObjects.length; i++) {
      var obj = gameObjects[i];
      if(obj.useless == true) gameObjects.splice(i, 1);
      
      if(obj.id === "Ammo") {
        if(isColliding(obj, this)) {
          this.wpnammo += 10;
          gameObjects.splice(i, 1);
        }
      }
      
      if(obj.id === "Crafting") {
        if(isColliding(obj, this)) {
          ALERT = "Press E to craft Basic Slingshot (1 Timber + 2 Leaves)";
          ALERTEXPIRY = 0.1;
          ALERTTIMER = 0;
        }
      }
      
      if(obj.id === "Animal") {
        if(isColliding(obj, this) && obj.wpncooldowntimer > (obj.wpncooldown * frameRate())) {
          this.hp -= obj.wpndmg;
          obj.wpncooldowntimer = 0;
          score += 3;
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
        image(kenny_wl, this.x - camera.x, this.y - camera.y,48,48);
        break;
      case "right":
        image(kenny_wr, this.x - camera.x, this.y - camera.y,48,48);
        break;
      case "backward":
        image(kenny_wb, this.x - camera.x, this.y - camera.y,48,48);
        break;
      default: // "forward" is the default
        image(kenny_wf, this.x - camera.x, this.y - camera.y,48,48);
    }
  } else {
    // Use standing sprites when not moving
    switch(this.facing) {
      case "left":
        image(kenny_sl, this.x - camera.x, this.y - camera.y,48,48);
        break;
      case "right":
        image(kenny_sr, this.x - camera.x, this.y - camera.y,48,48);
        break;
      case "backward":
        image(kenny_sb, this.x - camera.x, this.y - camera.y,48,48);
        break;
      default: // "forward" is the default
        image(kenny_sf, this.x - camera.x, this.y - camera.y,48,48);
    }
  }
    
    fill(0);
    noStroke();
    text("X: " + this.x + " | Y: " + this.y + "\n\nHP: " + this.hp + "\nArmor: " + this.armor + "\n\nWeapon: " + this.weapon + "\nWeapon Ammo: " + this.wpnammo + ((this.wpnammo <= 0) ? "  (YOU'RE OUT OF AMMO!)" : "") + "\nWeapon Power: " + this.wpnpower + "\nWeapon Speed: " + this.wpnspeed + "\nWeapon Cooldown: " + this.wpncooldown + "\nWeapon Damage: " + this.wpndmg, 10, 20);
  }
}

function shootBullet(player, gameObjects, camera) {
  if(player.wpncooldowntimer < frameRate() * player.wpncooldown)
    return;
  
  if(player.wpnammo <= 0) {
    setAlert("You are out of ammo!", 0.5);
    return;
  }
  
  const maxSpd = player.wpnspeed;

  const dx = mouseX - (player.x - camera.x);
  const dy = mouseY - (player.y - camera.y);

  const length = Math.sqrt(dx * dx + dy * dy);

  if (length !== 0) {
    const hspeed = (dx / length) * maxSpd;
    const vspeed = (dy / length) * maxSpd;

    var rock = new Rock(player.x + player.width/2, player.y + player.height/2, hspeed, vspeed, player.wpnpower, player.wpndmg);
    gameObjects.push(rock);
    
    score++;
    rocksThrown++;
  }
  
  player.wpncooldowntimer = 0;
  player.wpnammo--;
}
