/* global stroke fill strokeWeight rect createCanvas background noStroke text */

function Player(x, y) {
  this.x = x;
  this.y = y;
  this.width = 32;
  this.height = 32;
  this.hspd = 0;
  this.vspd = 0;
  this.hp = 100;
  this.armor = 0;
  this.wpncooldowntimer = 0;
  this.keys = {
    left: false,
    right: false,
    up: false,
    down: false
  };
  
  this.weapon = "Hands";

  this.update = function() {
    if(this.weapon === "Hands") {
      this.wpnpower = 0;
      this.wpnspeed = 6;
      this.maxspd = 4;
      this.wpncooldown = 3;
      this.wpndmg = 20;
    }
    
    if(this.keys.left) this.hspd = -this.maxspd;
    if(this.keys.right) this.hspd = this.maxspd;
    
    if((!this.keys.left && !this.keys.right) || (this.keys.left && this.keys.right)) this.hspd = 0;
    
    if(this.keys.up) this.vspd = -this.maxspd;
    if(this.keys.down) this.vspd = this.maxspd;
    
    if((!this.keys.up && !this.keys.down) || (this.keys.up && this.keys.down)) this.vspd = 0;
    
    this.x += this.hspd;
    this.y += this.vspd;
  }

  this.draw = function(camera) {
    stroke(0);
    fill(255);
    strokeWeight(1);
    rect(this.x - camera.x, this.y - camera.y, this.width, this.height);
    
    fill(0);
    noStroke();
    text("X: " + this.x + " | Y: " + this.y + "\n\nHP: " + this.hp + "\nArmor: " + this.armor + "\n\nWeapon: " + this.weapon + "\nWeapon Power: " + this.wpnpower + "\nWeapon Speed: " + this.wpnspeed + "\nWeapon Cooldown: " + this.wpncooldown + "\nWeapon Damage: " + this.wpndmg, 10, 20);
  }
}