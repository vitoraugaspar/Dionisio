
let body = document.getElementById("content");

function enviar(){
   let numeroUm = Number(document.getElementById("numeroUm").value);
   let numeroDois = Number(document.getElementById("numeroDois").value);
  
    if(numeroUm > numeroDois){
        body.innerHTML += `O número ${numeroUm} é maior que o número ${numeroDois}`
    }
    else {
        body.innerHTML += `O número ${numeroDois} é maior que o número ${numeroUm}`
    }
    }
        