let body = document.getElementById("content");

function enviar(){
   let contador = 0;
   let numeroUm = document.getElementById("numeroUm").value;
   let numeroDois = document.getElementById("numeroDois").value;
   if(numeroUm < numeroDois){
    for(i=numeroUm; i<=numeroDois; i++){
        if (i % 2 === 0) {
            contador += i;
        }
    }
   } else {
        for(i=numeroDois; i<=numeroUm; i++){
        if (i % 2 === 0) {
            contador += i;   
        }
    }
   }
   body.innerHTML+=`A soma dos valores pares compreendidos entre ${numeroUm} e ${numeroDois} é igual a: ${contador}. 
    <br>
   `
}     