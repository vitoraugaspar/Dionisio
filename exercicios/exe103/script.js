let despesas = [];
let totalGasto = 0;
let body = document.getElementById("content");

function enviar(){
    let despesa = {
        descrição: "",
        categoria: "",
        valor: 0,
    }

   despesa.descricao = document.getElementById("descricao").value;
   despesa.categoria = document.getElementById("categoria").value;
   despesa.valor = Number(document.getElementById("valor").value);

   body.innerHTML+=`
    Nome: ${despesa.descricao}<br>
    Categoria: ${despesa.categoria}<br>
    Preço: ${despesa.valor}<br>
    <br>
   `
   despesas.push(despesa);
   totalGasto += despesa.valor;

   body.innerHTML+=`
   Total de despesas no mês: ${totalGasto} <br>
   `
   }     