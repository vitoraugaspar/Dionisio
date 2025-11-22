
let body = document.getElementById("content");

function enviar(){
   let numeroUm = Number(document.getElementById("numeroUm").value);
   let numeroDois = Number(document.getElementById("numeroDois").value);
  
    if(numeroUm <= 0 || numeroDois <=0){
        return alert("Número precisa ser maior que zero");
    }
   let areaLosango =  ( numeroUm * numeroDois ) / 2
    body.innerHTML+=`A área do losango é igual a ${areaLosango}`
    }
        