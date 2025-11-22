
let body = document.getElementById("content");

function enviar(){
   let horas = Number(document.getElementById("horas").value);
    if (0 < horas < 24){
        let tempoDecorridoNoDiaEmMinutos = horas * 60;
        console.log(tempoDecorridoNoDiaEmMinutos)
    }
    else {
        alert("Insira um valor entre 0 e 24");
    }
        
}