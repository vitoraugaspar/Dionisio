let alunos = [];
let aprovados = 0;
let reprovados = 0;
let body = document.getElementById("content");

function enviar(){
    let aluno = {
        nome: "",
        notaUm: 0,
        notaDois: 0,
        media: 0,
        situacao: "Indefinido"
    }

   aluno.nome = document.getElementById("nome").value;
   aluno.notaUm = Number(document.getElementById("notaUm").value);
   aluno.notaDois = Number(document.getElementById("notaDois").value);
   let media = (aluno.notaUm + aluno.notaDois) / 2;
   aluno.media = media;
   if(media >=7){
    aluno.situacao = "Aprovado"
   } else {
    aluno.situacao = "Reprovado"
   }
   body.innerHTML+=`
    Nome: ${aluno.nome}<br>
    Primeira nota: ${aluno.notaUm}<br>
    Segunda nota: ${aluno.notaDois}<br>
    Média: ${aluno.media}<br>
    Situação: ${aluno.situacao}<br>
    <br>
   `
   alunos.push(aluno);
   
   if(aluno.situacao === "Reprovado"){
    reprovados++
   } else {
    aprovados++
   }

   body.innerHTML+=`
   Quantidade de aprovados: ${aprovados} <br>
   Quantidade de reprovados: ${reprovados} <br>
   `
   }     