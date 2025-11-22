
let body = document.getElementById("content");

function enviar(){
   let notaUm = Number(document.getElementById("notaUm").value);
   let notaDois = Number(document.getElementById("notaDois").value);
   let notaTres = Number(document.getElementById("notaTres").value);
  
    if(notaUm > 10 || notaUm < 0 || notaDois > 10 || notaDois <0 || notaTres > 10 || notaTres < 0){
        return body.innerHTML += `Valores devem estar entre 0 e 10`
    }
    let media = (notaUm + notaDois + notaTres) / 3
    if(media < 7.5){
        return body.innerHTML += `<p style="color: red"> Reprovado </p>`
    }
    if(media >= 7){
        return body.innerHTML += `<p style="color: green"> Aprovado</p>`
    }
    
    
    }
        