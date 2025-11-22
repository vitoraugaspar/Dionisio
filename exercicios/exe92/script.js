
let body = document.getElementById("content");
let contador = 0;
function enviar(){
  
    for(i = 0; i <=100; i++){
        contador +=i;
    }
    body.innerHTML+=`A soma de 0 a 100 é igual a  ${contador} <br>`
    }
        