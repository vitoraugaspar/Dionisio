let body = document.getElementById("content");
let capitais = ["Brasília", "Brazília", "Brasilia", "Brazilia", "brasilia", "brazilia", "brasília", "brazília"];

function enviar(){
   let capitalInserida = document.getElementById("capital").value;
   let capitalValida = capitais.find((elemento) => elemento === capitalInserida)
   if(capitalValida){
    body.innerHTML+=`Capital inserida é válida <br>`
   }
   else {
    body.innerHTML+=`Capital inserida é inválida <br>`
   }
        
}