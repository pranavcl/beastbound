function isColliding(obj, other) {
  return obj.x + obj.width > other.x &&
         obj.x < other.x + other.width &&
         obj.y + obj.height > other.y &&
         obj.y < other.y + other.height;
}

var animalsKilled = 0;
var score = 0;
var rocksThrown = 0;
var weaponsUnlocked = 0;
var enemiesUnlocked = 0;
var maxArmor = 0;
var timePassed = 0;
var timePassedMins = 0;
var timePassedSecs = 0;