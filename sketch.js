let aAtual = -10;
let tAtual = 0;
let xAtual = 0;
let yAtual = 0;
let sliderVx;
let sliderVy;
let botaoIniciar;
let lancado = false;
let terminou = false;

function setup() {
  createCanvas(600, 600);

  sliderVx = createSlider(0, 100, 50, 1); //slider para escolha da velocidade horizontal (0 a 100)
  sliderVx.position(30, 60);
  sliderVx.style("width", "200px");

  sliderVy = createSlider(0, 100, 50, 1); //slider para escolha da velocidade vertical (0 a 100)
  sliderVy.position(30, 100);
  sliderVy.style("width", "200px");

  botaoIniciar = createButton("INICIAR!"); //criar o botão iniciar
  botaoIniciar.position(80, 170);
  botaoIniciar.size(100, 40);
  botaoIniciar.mousePressed(iniciarLancamento);
}

function draw() {
  background(135, 206, 250); //usei o céu de fundo de tela
  noStroke();
  fill(63, 155, 11); //a grama 
  rect(0, 400, 600, 200);

  fill(255, 255, 0); //o sol
  ellipse(510, 80, 100, 100);
  fill(255); //as nuvens
  ellipse(500, 100, 80, 50);
  ellipse(450, 100, 80, 50);
  ellipse(400, 100, 80, 50);

  // Frase para orientação da escolha das velocidade
  fill(0);
  textSize(16);
  text("Deslize os cursores para escolha das velocidades", 30, 40);

  text("Vx: " + sliderVx.value(), 250, 75); //velocidade horizontal
  text("Vy: " + sliderVy.value(), 250, 115); //velocidade vertical

  if (lancado && !terminou) { //se a bolinha foi lançada e ainda não chegou ao chão
    let vx = sliderVx.value();
    let vy = sliderVy.value();
    xAtual = MRUV(vx, 0, tAtual);
    yAtual = MRUV(vy, aAtual, tAtual);
    tAtual += 0.1;

    if (yAtual <= 0 && tAtual > 0.1) { //se a bolinha chega no chão, o lançamento termina
      terminou = true;
    }
  }
  
//a bolinha vermelha
fill(255, 0, 0);
ellipse(50 + xAtual, 500 - yAtual, 20, 20);
  
  let vx = sliderVx.value();
  let vy = sliderVy.value();

  if (vx == vy && vx > 0) { //o alcance máximo horizontal se dá no ângulo de 45 graus, que se dá na condição dada
    fill(0);
    textSize(16);
    text("ALCANCE MÁXIMO HORIZONTAL!", 30, 150);
  }

  if (terminou) { // teste para saber se o lançamento acabou, ou seja, se a bolinha chegou no chão
    fill(0);
    textSize(16);
    text("Lançamento finalizado.", 30, 250);
    text("Alcance: " + nf(xAtual, 1, 1) + " pixels", 30, 275); //a função nf() do p5js pega o valor de xAtual e mostra o número com 1 casa inteira e 1 casa decimal.
  }
}

function MRUV(v, a, t) {
  return v * t + (a * t * t) / 2;
}

function iniciarLancamento() { //função é iniciada ao apertar o botão INICIAR! É quando a bolinha é lançada e não chegou ainda ao chão.
  tAtual = 0;
  xAtual = 0;
  yAtual = 0;
  lancado = true;
  terminou = false; //se terminou é true, então a bolinha chegou ao chão e o lançamento é encerrado
}