let estoque = [];

let body = document.getElementById("content");

function enviar(){
    let produto = {
        nome: "",
        categoria: "",
        preco: 0,
        quantidade_estoque: 0,
    }

   produto.nome = document.getElementById("nome").value;
   produto.categoria = document.getElementById("categoria").value;
   produto.preco = Number(document.getElementById("preco").value);
   produto.quantidade_estoque = Number(document.getElementById("quntidadeEstoque").value);

   body.innerHTML+=`
    Nome: ${produto.nome}<br>
    Categoria: ${produto.categoria}<br>
    Preço: ${produto.preco}<br>
    Quantidade em estoque: ${produto.quantidade_estoque}<br>
    <br>
   `
   estoque.push(produto);
   
   body.innerHTML+=`
   Quantidade de livros cadastrados: ${estoque.length} <br>
   `
   }     