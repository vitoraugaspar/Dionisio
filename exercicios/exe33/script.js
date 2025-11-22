
let body = document.getElementById("content");

function enviar(){
    let numero = Number(document.getElementById("numero").value);
    let elevadoDois = Math.pow(numero, 2)
    let elevadoTres = Math.pow(numero, 3)
    let elevadoQuatro = Math.pow(numero, 4)
    body.innerHTML += `O número é ${numero} e elevado a dois é ${elevadoDois}, elevado a três é ${elevadoTres} e elevado a quatro é ${elevadoQuatro} <br>`
        
}