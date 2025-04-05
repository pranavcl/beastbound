/*global WINDOW_WIDTH WINDOW_HEIGHT ALERT ALERTTIMER ALERTEXPIRY text textAlign CENTER LEFT BASELINE textSize fill rect frameRate*/

function Alert() {
  this.x = WINDOW_WIDTH/2;
  this.y = WINDOW_HEIGHT/2;
  this.fontSize = 24;
  
  this.update = function() {
    ALERTTIMER++;
    
    if(ALERTTIMER > ALERTEXPIRY*frameRate()) {
      ALERT = "";
    }
  }
  
  this.draw = function() {
    if(ALERT === "") return;
    
    fill(0, 0, 0, 125);
    rect(0, WINDOW_HEIGHT/2 - this.fontSize*1.5, WINDOW_WIDTH, this.fontSize*3);
    
    textSize(this.fontSize);
    fill(255);
    textAlign(CENTER, CENTER);
    text(ALERT, this.x, this.y);
    textAlign(LEFT, BASELINE);
    textSize(12);
  }
}
