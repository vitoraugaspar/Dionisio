let informations = {
    quantidadeDinheiro,
}
let body = document.getElementById("content");

function enviar(){
    informations.quantidadeDinheiro = Number(document.getElementById("quantidadeDinheiro").value);
    let unidadeDinheiro = informations.quantidadeDinheiro / 7;
    let amigoUm = unidadeDinheiro;
    let amigoDois = amigoUm * 2;
    let amigoTres = amigoDois * 2;
    body.innerHTML += `O total de dinheiro é ${informations.quantidadeDinheiro} O primeiro amigo recebeu ${amigoUm}, o segundo ${amigoDois} e o terceiro ${amigoTres}.
    `
}