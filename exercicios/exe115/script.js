
let body = document.getElementById("content");

function enviar(){
   let numero = Number(document.getElementById("numero").value);
   let sucessor = 0;
    if (0 < numero <= 60){
        if(numero === 60){
           return body.innerHTML+=` Sucessor do número ${numero} é ${sucessor} ; <br>
   <br>
   `
        }
        sucessor = numero + 1;
        body.innerHTML+=` Sucessor do número ${numero} é ${sucessor} ; <br>
   <br>
   `
    }
    else {
        alert("Insira um valor entre 0 e 24");
    }
        
}