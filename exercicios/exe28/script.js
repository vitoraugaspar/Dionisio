let informations = {
    totalConta:0,
    porcentagem:0
}

let body = document.getElementById("content");

function enviar(){
    informations.totalConta = Number(document.getElementById("quantidadetotalConta").value);
    informations.porcentagem = Number(document.getElementById("porcentagem").value);
    total = informations.totalConta - (informations.totalConta * (informations.porcentagem/100));
    body.innerHTML += `O total da conta é ${total} <br>`
        
}