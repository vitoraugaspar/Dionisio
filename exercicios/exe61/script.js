
let body = document.getElementById("content");

function enviar(){
   let numero = Number(document.getElementById("numero").value);
  
    if(numero < 0){
        return alert("Número precisa ser maior que zero");
    }
    if(numero % 2 === 0){
        body.innerHTML += `Numero é par <br>`
    } else {
        body.innerHTML += `Numero é impar <br>`
    }
    
    }
        