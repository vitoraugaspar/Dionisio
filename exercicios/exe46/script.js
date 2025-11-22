
let body = document.getElementById("content");

function enviar(){
    let altura = Number(document.getElementById("altura").value);
    let alturaDesejada = Number(document.getElementById("alturaDesejada").value);
    if ( alturaDesejada < 0 || altura < 0){
        return body.innerHTML += `Digite uma altura maior que 0`
    }
    else {
        let qntdDegrauAteAlturaDesejada = Math.ceil(alturaDesejada / altura)

    body.innerHTML += `A quantidade de degraus para atingir a altura de ${alturaDesejada} é igual a ${qntdDegrauAteAlturaDesejada}  <br>`
    }
        
}