let informations = {
    valorLanche,
    economizado
}
let body = document.getElementById("content");

function enviar(){
    informations.valorLanche = Number(document.getElementById("valorLanche").value);
    informations.economizado = Number(document.getElementById("economizado").value);
    let total = informations.valorLanche - informations.economizado
    body.innerHTML += `O usuário quer comprar um lanche de R$${informations.valorLanche} e tem economizado R$${informations.economizado} tendo que economizar mais R$${total}.
    `
}