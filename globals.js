function isColliding(obj, other) {
  return obj.x + obj.width > other.x &&
         obj.x < other.x + other.width &&
         obj.y + obj.height > other.y &&
         obj.y < other.y + other.height;
}

function distance(x1, y1, x2, y2) {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}

var animalsKilled = 0;
var score = 0;
var exp = 0;
var rocksThrown = 0;
var weaponsUnlocked = 0;
var enemiesUnlocked = 0;
var maxArmor = 0;
var timePassed = 0;
var timePassedMins = 0;
var timePassedSecs = 0;

var WINDOW_WIDTH = 960;
var WINDOW_HEIGHT = 720;
var WINDOW_COLOR = "#90A959";

var MAP_SIZE = 630;
var BLOCK_SIZE = 32;

var ALERTS = [{msg: "WASD to move, LMB to shoot", timer: 0, expiry: 3, priority: 1, id: "tips"}];

var images = {};
var mySounds = {};

function setAlert(msg, exp, priority, id) {  
  for(var i = 0; i < ALERTS.length; i++)
    if(ALERTS[i].msg == msg) return;
  
  ALERTS.push({
    msg: msg,
    timer: 0,
    expiry: exp,
    priority: priority,
    id: id
  });
}

function removeAlert(id) {
  for(var i = 0; i < ALERTS.length; i++)
    if(ALERTS[i].id == id) {
      ALERTS.splice(i, 1);
      return;
    }
}

function isInside(x1, x2, x3, x4, x5, x6) {
  // Determine the rectangle bounds (min and max for x and y)
  const minX = Math.min(x3, x5);
  const maxX = Math.max(x3, x5);
  const minY = Math.min(x4, x6);
  const maxY = Math.max(x4, x6);

  // Check if the point (x1, x2) lies within the rectangle bounds
  return x1 >= minX && x1 <= maxX && x2 >= minY && x2 <= maxY;
}