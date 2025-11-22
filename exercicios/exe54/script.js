
let body = document.getElementById("content");

function enviar(){
   let numero = Number(document.getElementById("numero").value);
  
    if(numero % 2 === 0){
        body.innerHTML += `O número é par`
    }
    else {
        body.innerHTML += `O número é impar`
    }
    }
        