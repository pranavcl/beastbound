/* global stroke fill strokeWeight loadImage image rect createCanvas background noStroke text textAlign CENTER LEFT BASELINE images*/

var monkey_anim;

function Animal(x, y, type) {
  this.id = "Animal";
  this.x = x;
  this.y = y;
  this.hspd = 0;
  this.vspd = 0;
  this.type = type;
  
  if(this.type == "Wild Monkey") {
    this.maxspd = 3;
    this.wpndmg = 20;
    this.wpncooldown = 1;
    this.wpncooldowntimer = 0;
    this.width = 48;
    this.height = 48;
    this.vision = 1000;
    this.expAmt = parseInt(5 + Math.random()*10);
    
    this.hp = 100;
    this.maxhp = 100;
  }
  
  if(this.type == "Mad Camel") {
    this.maxspd = 4;
    this.wpndmg = 30;
    this.wpncooldown = 0.8;
    this.wpncooldowntimer = 0;
    this.width = 48;
    this.height = 48;
    this.vision = 1000;
    this.expAmt = parseInt(15 + Math.random()*20);
    
    this.hp = 125;
    this.maxhp = 125;
  }
  
  if(this.type == "Jaguar") {
    this.maxspd = 6;
    this.wpndmg = 30;
    this.wpncooldown = 0.5;
    this.wpncooldowntimer = 0;
    this.width = 48;
    this.height = 48;
    this.vision = 1000;
    this.expAmt = parseInt(25 + Math.random()*30);
    
    this.hp = 150;
    this.maxhp = 150;
  }
  
  if(this.type == "Polar Bear") {
    this.maxspd = 3;
    this.wpndmg = 50;
    this.wpncooldown = 0.5;
    this.wpncooldowntimer = 0;
    this.width = 64;
    this.height = 64;
    this.vision = 1000;
    this.expAmt = parseInt(35 + Math.random()*40);
    
    this.hp = 200;
    this.maxhp = 200;
  }
  
  if(this.type == "Scorpion") {
    this.maxspd = 3;
    this.wpndmg = 80;
    this.wpncooldown = 1;
    this.wpncooldowntimer = 0;
    this.width = 48;
    this.height = 48;
    this.vision = 1000;
    this.expAmt = parseInt(45 + Math.random()*50);
    
    this.hp = 150;
    this.maxhp = 150;
  }
  
  this.update = function(gameObjects) {
    this.wpncooldowntimer++;
    
    for(var i = 0; i < gameObjects.length; i++) {
      var obj = gameObjects[i];
      
      if(obj.id !== "Player") continue;
      
      const dx = obj.x - this.x;
      const dy = obj.y - this.y;

      const length = Math.sqrt(dx * dx + dy * dy);

      if (length < this.vision) {
        this.hspd = (dx / length) * this.maxspd;
        this.vspd = (dy / length) * this.maxspd;
      } else {
        this.hspd = 0;
        this.vspd = 0;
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
    if(this.type === "Wild Monkey")
       image(images.monkey_anim, this.x - camera.x, this.y - camera.y, this.width, this.height);
    
    if(this.type === "Mad Camel" && this.hspd > 0)
      image(images.camel_right, this.x - camera.x, this.y - camera.y, this.width, this.height);
    
    if(this.type === "Mad Camel" && this.hspd < 0)
      image(images.camel_left, this.x - camera.x, this.y - camera.y, this.width, this.height);
    
    if(this.type === "Jaguar" && this.hspd > 0)
      image(images.jaguar_right, this.x - camera.x, this.y - camera.y, this.width, this.height);
    
    if(this.type === "Jaguar" && this.hspd < 0)
      image(images.jaguar_left, this.x - camera.x, this.y - camera.y, this.width, this.height);
    
    if(this.type === "Polar Bear" && this.hspd > 0)
      image(images.bear_right, this.x - camera.x, this.y - camera.y, this.width, this.height);
    
    if(this.type === "Polar Bear" && this.hspd < 0)
      image(images.bear_left, this.x - camera.x, this.y - camera.y, this.width, this.height);
    
    if(this.type === "Scorpion" && this.hspd > 0)
      image(images.scorpion_right, this.x - camera.x, this.y - camera.y, this.width, this.height);
    
    if(this.type === "Scorpion" && this.hspd < 0)
      image(images.scorpion_left, this.x - camera.x, this.y - camera.y, this.width, this.height);
    
    // Draw HP bar
    
    noStroke();
    fill(0);
    rect(this.x - camera.x - this.width/12, this.y - this.height/3 - camera.y, this.width, 8);
    
    // Name text
    textAlign(CENTER, CENTER);
    text(this.type, this.x + this.width/2 - camera.x, this.y - camera.y + this.height*1.25);
    textAlign(LEFT, BASELINE);
    
    stroke(0);
    strokeWeight(1);
    
    if(this.hp > 66)
      fill("#7DDA58");
    else if(this.hp > 33)
      fill("#FFDE59");
    else
      fill("#E4080A");
    
    rect(this.x - camera.x - this.width/12, this.y - this.height/3 - camera.y, this.width * this.hp/this.maxhp, 8);
  }
}