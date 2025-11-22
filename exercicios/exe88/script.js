
let body = document.getElementById("content");

function enviar(){
   let numeroUm = Number(document.getElementById("numeroUm").value);
   let numeroDois = Number(document.getElementById("numeroDois").value);
   let soma = numeroUm + numeroDois;
  
    if(soma > 10){
        let raizCubica = Math.pow(soma, 3);
        return body.innerHTML+=`Os valores digitados são ${numeroUm} e ${numeroDois}, a soma dos dois é igual a ${soma} e a raíz cúbica da adição é igual a ${raizCubica} <br>`
    }
    body.innerHTML+=`Os valores digitados são ${numeroUm} e ${numeroDois}, a soma dos dois é igual a ${soma} <br>`
    }
        