
let body = document.getElementById("content");

function enviar(){
   let preco = Number(document.getElementById("precoProduto").value);
  
    if(preco <= 0){
        return alert("Número precisa ser maior que zero");
    }
   let novoPreco = preco * 0.9;
    body.innerHTML+=`O valor do produto com 10% de desconto é igual a ${novoPreco}`
    }
        