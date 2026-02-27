
let numSec = Math.floor(Math.random()*10)+1;
console.log(numSec);

let acerto = document.getElementById("acerto");
let erro = document.getElementById("erro");
let carregando = document.getElementById("carregando")

function start()
{
  document.getElementById("batata").innerText= "aguardando resultado....";
  document.getElementById("eita").src ="https://media1.tenor.com/m/yoWKDGk7RTMAAAAC/spider-man.gif";
  carregando.currentTime=0;
  carregando.play()

  setTimeout(vericarResultado,5005);



}
function reset(){
  window.location.reload();
}

function vericarResultado() {
    let palpite = parseInt(document.getElementById("chute").value);

  if(numSec == palpite ){
    document.getElementById ("batata").innerText=( "Acertou bb, Parabéns!!!");
    document.getElementById("eita").src ="https://media1.tenor.com/m/b8y0n7KJ91gAAAAC/lone-wolf-alpha-male-core-sigma.gif";
    acerto.currentTime = 0;
    acerto.play();
  
}else{
    document.getElementById("batata").innerText= ("Você Errou, mó ruim vc né?!!!! ");
    document.getElementById("eita").src ="https://media1.tenor.com/m/JRJPU6H35PwAAAAd/spider-man-spider-man-web-of-shadows.gif";
    erro.currentTime = 0;
    erro.play();

  }
}

