let c1=[84, 92, 166];
let c2=[87, 114, 162];
let c3=[70, 105, 180];
let c4=[90, 122, 190];
let c5=[100, 138, 180];
let c6=[109, 111, 171];
let c7=[109, 111, 151];
let PetalColours=[c1,c2,c3,c4,c5,c6,c7]

class FlowerT1 {
  constructor(x, y) {
    this.x = x*2;
    this.y = y*2;
    if (keyIsDown(83)) {
    this.size = random(10, 50);
  } 
  else if (keyIsDown(66)) {
    this.size = random(100, 150);
  } 
  else {
    this.size = random(50, 100);
  }
    let ran = floor(random(PetalColours.length));
    this.colour = PetalColours[ran];
  }

  display() {
    push();
    translate(this.x-1000, -20 ,this.y-1000);
    this.Stem();
    this.Petals();
    pop();
  }
  
  Stem() {
    fill(90, 184, 35);
    cylinder(this.size * 0.08, this.size);
  }
  

  Petals() {
    noStroke();
  
    fill(this.colour[0], this.colour[1], this.colour[2]);
    push();
    translate(0, -this.size / 2, 0);
    for (let i = 0; i < 8; i++) {
      push();
      rotateY(360 / 8 * i);
      translate(0, -this.size * 0.15, this.size * 0.35);
      scale(this.size * 0.15, this.size * 0.4, this.size * 0.1);
      sphere(1);
      pop();
    }
    fill(247, 231, 125);
    sphere(this.size * 0.15);
    pop();
  }
}