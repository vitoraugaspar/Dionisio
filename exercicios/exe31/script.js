
let body = document.getElementById("content");

function enviar(){
    let numero = Number(document.getElementById("numero").value);
    let raizQuadrada = numero * numero;
    body.innerHTML += `O número é ${numero} e sua raíz quadrada é ${raizQuadrada} <br>`
        
}