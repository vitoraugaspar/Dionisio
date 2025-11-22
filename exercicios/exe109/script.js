let usuarios = [];
let usersDiv = document.getElementById("content");
let body = document.getElementById("content2");

function enviar(){
   let usuario = {
    nome: "",
    idade: 0,
    email: "",
    estado:""
   }

   usuario.nome = document.getElementById("nome").value;
   usuario.idade = Number(document.getElementById("idade").value);
   usuario.email = document.getElementById("email").value;
   usuario.estado = document.getElementById("estado").value;
   
   usuarios.push(usuario);
   console.log(usuarios);

   let usuariosEmSP = usuarios.filter(el => el.estado === "sao-paulo").length;
   let usuariosEmMG = usuarios.filter(el => el.estado === "minas-gerais").length;
   let usuariosEmRJ = usuarios.filter(el => el.estado === "rio-de-janeiro").length;
   
   body.innerHTML="";

   let div = document.createElement("div");
   usersDiv.appendChild(div)

   div.innerHTML+=` Nome: ${usuario.nome} <br>
   Idade: ${usuario.idade} <br>
   Email: ${usuario.email} <br>
   Estado: ${usuario.estado} <br> 
   <br>
   `
   body.innerHTML+=`Total de pessoas cadastradas até o momento: ${usuarios.length}; <br>
   SP: ${usuariosEmSP}; <br>
   MG: ${usuariosEmMG}; <br>
   RJ: ${usuariosEmRJ}. <br>
   <br>
   `
}     