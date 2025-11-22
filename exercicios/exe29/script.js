let informations = {
    precoLivro:0,
    porcentagem:10
}

let body = document.getElementById("content");

function enviar(){
    informations.precoLivro = Number(document.getElementById("precoLivro").value);
    total = informations.precoLivro - (informations.precoLivro * (informations.porcentagem/100));
    body.innerHTML += `O total da conta é ${total} <br>`
        
}