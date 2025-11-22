let informations = {
    quantityBaunilha,
    quantityChocolate,
    price
}
let body = document.getElementById("content");

function enviar(){
    informations.quantityBaunilha = Number(document.getElementById("quantityBaunilha").value);
    informations.quantityChocolate = Number(document.getElementById("quantityChocolate").value);
    informations.price = Number(document.getElementById("price").value);
    let totalBaunilha = informations.price * informations.quantityBaunilha
    let totalChocolate = informations.price * informations.quantityChocolate
    body.innerHTML += `A quantidade vendida de Baunilha foi de ${informations.quantityBaunilha} com o preço de R$${informations.price}. O faturamento total foi de R$${totalBaunilha}. <br>
    A quantidade vendida de Chocolate foi de ${informations.quantityChocolate} com o preço de R$${informations.price}. O faturamento total foi de R$${totalChocolate}. <br>
    
    `
}