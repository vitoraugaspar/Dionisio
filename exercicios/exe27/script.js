let informations = {
    quantidadeFlores,
}
let quantidadeDeFloresDuranteDias = [];

let body = document.getElementById("content");

function enviar(){
    informations.quantidadeFlores = Number(document.getElementById("quantidadeFlores").value);
    for( i = 0; i < 5; i++){
        quantidadeDeFloresDuranteDias[i] = (i + 1) * informations.quantidadeFlores
        body.innerHTML += `O total de flores é igual a ${informations.quantidadeFlores} e no dia ${i+1},  quantidade de flores é igual a ${quantidadeDeFloresDuranteDias[i]} <br>`
    }    
}