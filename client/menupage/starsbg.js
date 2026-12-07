export class StarsData {
  #canvas = null;
  #ctx = null;
  #layers = null;

  static randNoZero = function(){
    const rand = Math.random();
    return rand == 0 ? 1 : rand;
  }

  static randRange = function(min, max){
    return (StarsData.randNoZero() * (max - min)) + min;
  }

  static StarLayer = class StarLayer {
    fillStyle = null;
    size = null;
    speed = null;
    starCount = null;
    stars = null;

    static Star = class Star {
      #x = 0;
      #y = 0;

      contructor(){
        this.#x = StarsData.randNoZero();
        this.#y = StarsData.randRange(0.8, 1.8);
      }

      update(data, layer){
        this.#y -= layer.speed;
        const relativeSize = layer.size * Math.sqrt(data.#canvas.width * data.#canvas.height);
        data.#ctx.fillRect(data.#canvas.width * this.#x, data.#canvas.width * this.#y,
            relativeSize, relativeSize);
        if(this.#y < 0){
          this.#x = StarsData.randNoZero();
          this.#y = StarsData.randRange(1, 2);
        }
      }
    }

    #init(){
      for(let i = 0;i < this.starCount;i++) this.stars.push(new StarLayer.Star()); 
    }

    constructor(fillStyle, size, speed, starCount){
      this.fillStyle = fillStyle;
      this.size = size;
      this.speed = speed;
      this.starCount = starCount;
      this.stars = [];
      this.#init();
    }

    update(data){
      data.#ctx.fillStyle = this.fillStyle;
      this.stars.forEach(star => star.update(data, this));
    }
  }

  constructor(canvas){
    this.#canvas = canvas;
    this.#ctx = canvas.getContext("2d");
    this.#layers = [];
  }

  update(){
    const startFillStyle = this.#ctx.fillStyle;
    this.#canvas.width = this.#canvas.clientWidth;
    this.#canvas.height = this.#canvas.clientHeight;

    this.#ctx.clearRect(0, 0, this.#canvas.width, this.#canvas.height);
    this.#layers.forEach(layer => layer.update(this));
    this.#ctx.fillStyle = startFillStyle;
  }

  addLayer(fillStyle, size, speed, starCount){
    this.#layers.push(new StarsData.StarLayer(fillStyle, size, speed, starCount))
  }
}

