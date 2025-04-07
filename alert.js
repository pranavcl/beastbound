/*global WINDOW_WIDTH WINDOW_HEIGHT ALERT ALERTTIMER ALERTEXPIRY text textAlign CENTER LEFT BASELINE textSize fill rect frameRate ALERTS stroke strokeWeight*/

function Alert() {
  this.x = WINDOW_WIDTH/2;
  this.y = WINDOW_HEIGHT/2;
  this.impAlertIndex = 0;
  this.impAlertPriority = -100;
  this.fontSize = 24;
  
  this.update = function() {    
    for(var i = 0; i < ALERTS.length; i++) {
      if(ALERTS[i].priority > this.impAlertPriority) {
        this.impAlertIndex = i;
        this.impAlertPriority = ALERTS[i].priority;
      }
    }
    
    if (ALERTS[this.impAlertIndex] == undefined) return;
    
    ALERTS[this.impAlertIndex].timer++;
    
    if(ALERTS[this.impAlertIndex].timer > ALERTS[this.impAlertIndex].expiry * frameRate()) {
      ALERTS.splice(this.impAlertIndex, 1);
      this.impAlertPriority = -100;
    }
  }
  
  this.draw = function() {
    if (ALERTS[this.impAlertIndex] == undefined) return;
    
    fill(0, 0, 0, 125);
    strokeWeight(1);
    stroke(0);
    rect(0, WINDOW_HEIGHT/2 - this.fontSize*1.5, WINDOW_WIDTH, this.fontSize*3);
    
    textSize(this.fontSize);
    fill(255);
    textAlign(CENTER, CENTER);
    text(ALERTS[this.impAlertIndex].msg, this.x, this.y);
    textAlign(LEFT, BASELINE);
    textSize(12);
  }
}
