let informations = {
    precoProdutoUm: 0,
    precoProdutoDois: 0,
    precoProdutoTres: 0,
}
let body = document.getElementById("content");

function enviar(){
    informations.precoProdutoUm = Number(document.getElementById("precoProdutoUm").value);
    informations.precoProdutoDois = Number(document.getElementById("precoProdutoDois").value);
    informations.precoProdutoTres = Number(document.getElementById("precoProdutoTres").value);
    if ( informations.precoProdutoUm < 0 || informations.precoProdutoDois < 0 || informations.precoProdutoTres < 0){
        return body.innerHTML += `Algum valor está invalido`
    }
    else {
        let totalSemDesconto = informations.precoProdutoUm + informations.precoProdutoDois + informations.precoProdutoTres;
        let totalComDescontoDez = totalSemDesconto * 0.9;
        let totalComDescontoVinte = totalSemDesconto * 0.8;
        let totalComDescontoTrinta = totalSemDesconto * 0.7;
        let totalComDescontoCinquenta = totalSemDesconto * 0.5;

    body.innerHTML += `O total da compra sem desconto é igual a R$${totalSemDesconto}, com desconto de 10% é igual a R$${totalComDescontoDez}, com desconto de 20% é igual a R$${totalComDescontoVinte}, com desconto de 30% é igual a R$${totalComDescontoTrinta} e com 50% de desconto é igual a R$${totalComDescontoCinquenta} <br>`
    }
        
}