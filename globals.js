function isColliding(obj, other) {
  return obj.x + obj.width > other.x &&
         obj.x < other.x + other.width &&
         obj.y + obj.height > other.y &&
         obj.y < other.y + other.height;
}

var gameState = "game";
var gameObjects = [];

function startGame() {
  player = new Player(WINDOW_WIDTH/2 - 16, WINDOW_HEIGHT/2 - 16);
  camera = new Camera(0, 0);
  animal = new Animal(0, 0, "Wild Monkey");
  ammo = new Ammo(100, 600);
  
  gameObjects.push(camera);
  gameObjects.push(animal);
  gameObjects.push(ammo);
  gameObjects.push(player);
}