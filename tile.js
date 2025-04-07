/*global images image BLOCK_SIZE*/

function Tile(x, y, type) {
  this.x = x;
  this.y = y;
  this.type = type;
  this.objectType = "tile";
  
  this.update = function() {
    
  }
  
  this.draw = function(camera) {
    if(this.type != 5 && this.type != 33 && this.type != 21 && this.type != 8 && this.type != 7) console.log(this.x + "," + this.y + "," + this.type)
    
    image(images.basic_tileset, this.x - camera.x, this.y - camera.y, BLOCK_SIZE, BLOCK_SIZE, parseInt(this.type%8)*BLOCK_SIZE, parseInt(this.type/8)*BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
  }
}