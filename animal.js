/* global stroke fill strokeWeight loadImage image rect createCanvas background noStroke text textAlign CENTER LEFT*/

var monkey_anim;

function preload(){
  monkey_anim = loadImage("https://cdn.glitch.global/6f4cb5b2-120d-4c59-81e1-521a2ce6d9ee/goofy_monkey.gif?1743849538046");
}

function Animal(x, y, type) {
  this.id = "Animal";
  this.x = x;
  this.y = y;
  this.hspd = 0;
  this.vspd = 0;
  
  this.hp = 100;
  this.maxhp = 100;
  this.width = 32;
  this.height = 32;
  this.type = type;
  
  if(this.type == "Wild Monkey") {
    this.maxspd = 2;
    this.wpndmg = 20;
    this.wpncooldown = 0.5;
    this.wpncooldowntimer = 0;
  }
 
  
  this.update = function(gameObjects) {
    this.wpncooldowntimer++;
    
    for(var i = 0; i < gameObjects.length; i++) {
      var obj = gameObjects[i];
      
      if(obj.id !== "Player") continue;
      
      const dx = obj.x - this.x;
      const dy = obj.y - this.y;

      const length = Math.sqrt(dx * dx + dy * dy);

      if (length !== 0) {
        this.hspd = (dx / length) * this.maxspd;
        this.vspd = (dy / length) * this.maxspd;
      }
    }
    
    this.x += this.hspd;
    this.y += this.vspd;
  }
  
  this.draw = function(camera) {
    // Draw body
    
    stroke(0);
    fill(255, 0, 0);
    strokeWeight(1);
    image(monkey_anim, this.x - camera.x, this.y - camera.y,48,48);
    
    // Draw HP bar
    
    noStroke();
    fill(0);
    rect(this.x - 8 - camera.x, this.y - 16 - camera.y, this.width + 16, 8);
    textAlign(CENTER);
    text(this.type, this.x + this.width/2 - camera.x, this.y - camera.y + this.width*(3/2));
    textAlign(LEFT);
    
    stroke(0);
    strokeWeight(1);
    
    if(this.hp > 66)
      fill("#7DDA58");
    else if(this.hp > 33)
      fill("#FFDE59");
    else
      fill("#E4080A");
    
    rect(this.x - (this.width/4) - camera.x, this.y - (this.height/2) - camera.y, (this.width + (this.width/2)) * this.hp/this.maxhp, 8);
  }
}