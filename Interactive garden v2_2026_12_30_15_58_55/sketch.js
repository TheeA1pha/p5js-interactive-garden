let grave;
let gren=[97, 181, 48];
let clovgreen=[89, 171, 111];
let flowpink=[166, 94, 132];
let flowers = [];

async function setup() {
  img = await loadImage('image-1.jpeg');
  img2= await loadImage('image.png');
  img3= await loadImage('image.jpeg');
  img4 = await loadImage('image-2.jpeg');
  grave = await loadModel('stone.obj',true);
  soil= await loadModel('soil.obj',true);
  stone = await loadModel('rocks.obj',true);
  imggrave = await loadImage('grave.png');
  imgsoil= await loadImage('soil.png');
  imgstone = await loadImage('stone.png');
  clover = await loadModel('clover.obj',true);
  sakura = await loadModel('Sakura.obj',true);
  
  angleMode(DEGREES);
  createCanvas(800, 800, WEBGL);
  debugMode();
}

function draw() {
  panorama(img);
  orbitControl();
  ambientLight(60)
  pointLight(200, 200, 200, mouseX-1000,mouseY-1000,100);
  noStroke();
  ourgrave();
  push();
  texture(img2)
  box(2000,10,2000);

  
  randomSeed(99);
  create();
  randomSeed(10);
  translate(200,0,200)
  create();
  randomSeed(10);
  translate(500,0,-700)
  create();
  pop();

  
  translate(0,0,-700);
  trees();
  translate(-200,0,1000);
  trees();
  translate(-250,0,200);
  trees();
  translate(1000,0,200);
  trees();
  
  for (let flower of flowers) {
  randomSeed();
  flower.display();
  }

}

function mouseClicked(){
  flowers.push(new FlowerT1(mouseX, mouseY));
}


function trees(){
  texture(img3);
  n = random(200,500);
  h= random(350,700);
  w= random(15,40);
  push();
  translate(0,-h/2,0)
  cylinder(w,h);
  translate(0,-h/2,0)
  texture(img4);
  scale(1,0.78)
  sphere(w*6);
  pop();
}

function create(){
  push();
  texture(img2)
  n = random(20,50);
  for (i=0; i<=n; i+=1){
    x = random(-100, 100);
    y = random(-100, 100);
    h= random(10,150);
    w= random(5,15);
    push();
    translate(x,-h/2,y);
    box(w,h,w);
    pop();
  }
  pop();
}

function ourgrave(){
  push();
  let axis= createVector(0.4,0,1);
  rotate(180,axis);
  scale(-1,1,1)
  translate(-600,100,200);
  texture(imggrave);
  model(grave);
  translate(100,-80,0);
  texture(imgstone);
  model(stone);
  texture(imgsoil);
  model(soil);
  pop();
}

function cloverpatch(){
  fill(clovgreen);
  scale(10,10,10);
  model(clover);
}

function sakurapatch(){
  fill(flowpink);
  model(sakura);
  
}