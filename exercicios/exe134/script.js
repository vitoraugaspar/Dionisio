let body = document.getElementById("content");
let numeros = [];
let numeroInformacoes = {
         numeroInformado: 0,
         sequenciaFormada: [],
         quantidadeNumerosExibidos: 0
      }

function enviar(){
   
   numeroInformacoes.numeroInformado = Number(document.getElementById("numero").value);
   if(numeroInformacoes.numeroInformado>0){
      for(i = numeroInformacoes.numeroInformado; i >= 0; i--){
         numeroInformacoes.sequenciaFormada.push(i);
         if(numeroInformacoes.numeroInformado > 40){
             body.innerHTML+= `
            <p style = "color: red">${i}</p>
            `
         }
         else if (15 < numeroInformacoes.numeroInformado <= 40){
             body.innerHTML+= `
            <p style = "color: green">${i}</p>
            `
         }

         else {
             body.innerHTML+= `
            <p style = "color: blue">${i}</p>
            `
         }
      }
      let tamanho = numeroInformacoes.sequenciaFormada.length;
      numeroInformacoes.quantidadeNumerosExibidos = tamanho;
      console.log(numeroInformacoes)
   } else {
      alert("Número necessita ser maior que zero");
   }
        
}