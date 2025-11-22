
let body = document.getElementById("content");
let contador = 0;

function enviar(){
   let numeroUm = Number(document.getElementById("numeroUm").value);
   if (numeroUm > 0){
    for(i = 0; i <=numeroUm; i++){
        contador +=i;
    }
    body.innerHTML+=`A soma de 0 ao número ${numeroUm} é igual a  ${contador} <br>`
    }
   
   }     