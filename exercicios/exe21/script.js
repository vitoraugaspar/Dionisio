let informations = {
    quantity,
    price
}
let body = document.getElementById("content");

function enviar(){
    informations.quantity = Number(document.getElementById("quantity").value);
    informations.price = Number(document.getElementById("price").value);
    let total = informations.price * informations.quantity
    body.innerHTML += `A quantidade vendida foi de ${informations.quantity} com o preço de R$${informations.price}. O faturamento total foi de R$${total}
    `
}