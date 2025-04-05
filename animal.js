/* global stroke fill strokeWeight rect createCanvas background noStroke */

function Animal(x, y) {
  this.id = "Animal";
  this.x = x;
  this.y = y;
  this.hspd = 0;
  this.vspd = 0;
  
  this.hp = 100;
  this.maxhp = 100;
  this.width = 32;
  this.height = 32;
  
  this.maxspd = 4;
  this.wpndmg = 20;
  this.wpncooldown = 0.5;
  this.wpncooldowntimer = 0;
  
  this.update = function(gameObjects) {
    this.wpncooldowntimer++;
    console.log(this.height);
    
    for(var i = 0; i < gameObjects.length; i++) {
      var obj = gameObjects[i];
      
      if(obj.id !== "Player") return;
      
      const dx = this.x - obj.x;
      const dy = this.y - obj.y;

      const length = Math.sqrt(dx * dx + dy * dy);

      if (length !== 0) {
        this.hspd = (dx / length) * this.maxspd;
        this.vspd = (dy / length) * this.maxspd;
        
        console.log(this.hspd + "|" + this.vspd);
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
    rect(this.x - camera.x, this.y - camera.y, this.width, this.height);
    
    // Draw HP bar
    
    noStroke();
    fill(0);
    rect(this.x - 8 - camera.x, this.y - 16 - camera.y, this.width + 16, 8);
    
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