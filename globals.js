function isColliding(obj, other) {
  return obj.x + obj.width > other.x &&
         obj.x < other.x + other.width &&
         obj.y + obj.height > other.y &&
         obj.y < other.y + other.height;
}

var gameState = "game";