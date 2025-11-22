
let body = document.getElementById("content");
let contador = 0;

function enviar(){
    for(i = 1000; i >= 0; i--){
        if(i % 5 === 0 && i % 3 === 0 ){
            contador+=i;
        }
    }
    body.innerHTML+=`A soma dos números divisíveis por 3 e 5 de 1000 a 0 é igual a ${contador} <br>`
   }     