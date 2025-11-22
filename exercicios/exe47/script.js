
let body = document.getElementById("content");

function enviar(){
    let pesoEmKg = Number(document.getElementById("peso").value);
    let alturaEmCm = Number(document.getElementById("altura").value);
    if ( pesoEmKg < 0 || alturaEmCm < 0){
        return body.innerHTML += `Algum valor está invalido`
    }
    else {
        let IMC = pesoEmKg / ((alturaEmCm/100) * (alturaEmCm/100))

    body.innerHTML += `O IMC é igual a ${IMC} <br>`
    }
        
}