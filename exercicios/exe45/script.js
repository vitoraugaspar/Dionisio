
let body = document.getElementById("content");

function enviar(){
    let salario = Number(document.getElementById("salario").value);
    let salarioComAumento = salario * 1.25;
    
    body.innerHTML += `Salário inicial: ${salario}e passou a ser ${salarioComAumento} <br>`
        
}