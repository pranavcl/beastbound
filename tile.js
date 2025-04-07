/*global images image*/

function Tile(x, y, type) {
  this.x = x;
  this.y = y;
  this.type = type;
  
  this.update = function() {
    
  }
  
  this.draw = function(camera) {
    image(images.basic_tileset, this.x - camera.x, this.y - camera.y, 32, 32, )
  }
}