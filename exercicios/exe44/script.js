
let body = document.getElementById("content");

function enviar(){
    let temperaturaEmC = Number(document.getElementById("temperaturaEmC").value);
    let temperaturaEmF = temperaturaEmC*(9.0/5.0)+32.0
    
    body.innerHTML += `A temperatura em Celsius é de ${temperaturaEmC} e em Fahrenheit é de ${temperaturaEmF} <br>`
        
}