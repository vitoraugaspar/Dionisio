
let body = document.getElementById("content");

function enviar(){
    let idade = Number(document.getElementById("idade").value);
    let idadeEmDias = idade * 365;
    body.innerHTML += `A idade inserida é ${idade} e a quantidade de dias vividos é igual a ${idadeEmDias} <br>`
        
}