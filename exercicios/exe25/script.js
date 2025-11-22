let informations = {
    quantidadeBala,
    numeroAmigos
}
let body = document.getElementById("content");

function enviar(){
    informations.quantidadeBala = Number(document.getElementById("quantidadeBala").value);
    informations.numeroAmigos = Number(document.getElementById("numeroAmigos").value);
    let total = informations.quantidadeBala / informations.numeroAmigos
    body.innerHTML += `O total de balas é igual a ${informations.quantidadeBala} e o total de amigos é de ${informations.numeroAmigos}. Cada amigo irá receber ${total} bala(s).
    `
}