/*global images image BLOCK_SIZE*/

var tilesetArray = [images.basic_tileset, images.layer1_tileset];
var tilesetNumsArray = [8, 32]

function Tile(x, y, type, tileset) {
  this.x = x;
  this.y = y;
  this.type = type;
  this.tileset = tileset;
  this.objectType = "tile";
  
  this.update = function() {
    
  }
  
  this.draw = function(camera) {
    image(tilesetArray[this.tileset], this.x - camera.x, this.y - camera.y, BLOCK_SIZE, BLOCK_SIZE, parseInt(this.type%tilesetNumsArray[this.tileset])*BLOCK_SIZE, parseInt(this.type/tilesetNumsArray[this.tileset])*BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
  }
}