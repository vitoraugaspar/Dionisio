
let body = document.getElementById("content");
let contador = 0;

function enviar(){
   let numeroUm = Number(document.getElementById("numeroUm").value);
   if (numeroUm < 10){
    for(i = 20; i >= numeroUm; i--){
        body.innerHTML+=`${i} <br>`
    }
    }
   
   }     