let informations = {
    mesadaValue,
    economizar
}
let body = document.getElementById("content");

function enviar(){
    informations.mesadaValue = Number(document.getElementById("mesadaValue").value);
    informations.economizar = Number(document.getElementById("economizar").value);
    let total = informations.mesadaValue - informations.economizar
    body.innerHTML += `O usuário recebe R$${informations.mesadaValue} de mesada e quer economizar R$${informations.economizar} sobrando então R$${total}.
    `
}