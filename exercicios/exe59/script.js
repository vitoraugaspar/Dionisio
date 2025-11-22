
let body = document.getElementById("content");

function enviar(){
   let numero = Number(document.getElementById("numero").value);
  
    if(numero % 2 === 0){
        let numeroAoQuadrado = Math.pow(numero, 2);
        body.innerHTML += `Numero ao quadrado: ${numeroAoQuadrado}`
    } else {
        let numeroAoCubo = Math.pow(numero, 3);
        body.innerHTML += `Numero ao cubo: ${numeroAoCubo}`
    }
    
    
    }
        