/*global images image*/

function Tile(x, y, type) {
  this.x = x;
  this.y = y;
  this.type = type;
  this.objectType = "tile";
  
  this.update = function() {
    
  }
  
  this.draw = function(camera) {
    if(this.type == -1) this.type = 5;
    
    image(images.basic_tileset, this.x - camera.x, this.y - camera.y, undefined, undefined, parseInt(this.type%8)*32, parseInt(this.type/8)*32);
  }
}