import * as stars from './starsbg.js';
const g_starData = new stars.StarsData(document.getElementById("star-canvas"));
g_starData.addLayer("rgba(225, 255, 225, 225)", 0.0025, 0.002, 100);
g_starData.addLayer("rgba(200, 255, 200, 180)", 0.002, 0.00167, 100);
g_starData.addLayer("rgba(180, 235, 180, 150)", 0.0015, 0.00133, 100);
g_starData.addLayer("rgba(160, 215, 160, 130)", 0.001, 0.001, 100);
animate();

function animate(){
  g_starData.update();
  requestAnimationFrame(animate);
}

function mouseOver(obj){  
    for(let index = 0; index < obj.children.length; index++) {
      const element = obj.children[index];
      if(element.className == "desc" || element.className == "descHide"){
          element.className = "descApear"
      }
    }
}

function mouseOut(obj){
    for(let index = 0; index < obj.children.length; index++) {
      const element = obj.children[index];
      if(element.className == "descApear"){
        element.className = "descHide"
      }
    }
}

window.mouseOver = mouseOver;
window.mouseOut = mouseOut;
