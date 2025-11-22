let informations = {
    salarioMinimo: 0,
    kvPreco: 0,
    quantidadeKv: 0,
    gastosEmKv: 0,
    contaComDesconto: 0
}
let body = document.getElementById("content");

function enviar(){
    informations.salarioMinimo = Number(document.getElementById("salarioMinimo").value);
    informations.quantidadeKv = Number(document.getElementById("quantidadeKv").value);
    let CemKv = informations.salarioMinimo / 7;
    informations.kvPreco = CemKv / 100;
    informations.gastosEmKv = informations.quantidadeKv * informations.kvPreco;
    informations.contaComDesconto = informations.gastosEmKv * 0.9;
    body.innerHTML += `O valor por Kv é de R$${informations.kvPreco} o total da conta é de R$${informations.gastosEmKv} e a conta com desconto é de R$${informations.contaComDesconto} <br>`
        
}