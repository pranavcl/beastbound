/*global images image BLOCK_SIZE*/

var tilesetArray = [images.basic_tileset, images.layer1_tileset];
var tilesetNumsArray = [8, 32, 32, 32, 32, 32]

function Tile(x, y, type, tileset) {
  this.x = x;
  this.y = y;
  this.type = type;
  this.tileset = tileset;
  this.objectType = "tile";
  
  this.update = function() {
    
  }
  
  this.draw = function(camera) {
    if(this.tileset == 0)
      image(images.basic_tileset, this.x - camera.x, this.y - camera.y, BLOCK_SIZE, BLOCK_SIZE, parseInt(this.type%tilesetNumsArray[this.tileset])*BLOCK_SIZE, parseInt(this.type/tilesetNumsArray[this.tileset])*BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    else if(this.tileset == 1)
      image(images.layer1_tileset, this.x - camera.x, this.y - camera.y, BLOCK_SIZE, BLOCK_SIZE, parseInt(this.type%tilesetNumsArray[this.tileset])*BLOCK_SIZE, parseInt(this.type/tilesetNumsArray[this.tileset])*BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    else if(this.tileset == 2)
      image(images.layer2_tileset, this.x - camera.x, this.y - camera.y, BLOCK_SIZE, BLOCK_SIZE, parseInt(this.type%tilesetNumsArray[this.tileset])*BLOCK_SIZE, parseInt(this.type/tilesetNumsArray[this.tileset])*BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    else if(this.tileset == 3)
      image(images.layer3_tileset, this.x - camera.x, this.y - camera.y, BLOCK_SIZE, BLOCK_SIZE, parseInt(this.type%tilesetNumsArray[this.tileset])*BLOCK_SIZE, parseInt(this.type/tilesetNumsArray[this.tileset])*BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    else if(this.tileset == 4)
      image(images.layer4_tileset, this.x - camera.x, this.y - camera.y, BLOCK_SIZE, BLOCK_SIZE, parseInt(this.type%tilesetNumsArray[this.tileset])*BLOCK_SIZE, parseInt(this.type/tilesetNumsArray[this.tileset])*BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    else if(this.tileset == 5)
      image(images.layer5_tileset, this.x - camera.x, this.y - camera.y, BLOCK_SIZE, BLOCK_SIZE, parseInt(this.type%tilesetNumsArray[this.tileset])*BLOCK_SIZE, parseInt(this.type/tilesetNumsArray[this.tileset])*BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    else if(this.tileset == 6)
      image(images.layer6_tileset, this.x - camera.x, this.y - camera.y, BLOCK_SIZE, BLOCK_SIZE, parseInt(this.type%tilesetNumsArray[this.tileset])*BLOCK_SIZE, parseInt(this.type/tilesetNumsArray[this.tileset])*BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    else
      console.log("Could not draw tile");
  }
}