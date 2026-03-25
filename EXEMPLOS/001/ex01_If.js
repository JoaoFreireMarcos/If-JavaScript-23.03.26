function CalcularMedia(){
    var inNome = document.getElementById("inNome");
    var inNota1 = document.getElementById("inNota1");
    var inNota1 = document.getElementById("inNota1");
    var outSituacao = document.getElementById("outSituacao");
    var outMedia = document.getElementById("outMedia");

    //obtém os conteúdos dos campos de edição da página
    var nome = inNome.value;
    var nota1 = Number(inNota1.value);
    var nota2 = Number(inNota2.value);

    //cálculo da média
    var media = (nota1+nota2)/2;

    //mostra o resultado da média
    outMedia.textContent = "Média das notas: " + media.toFixed(1);

    //cria a condição
    if(media>=7){
        outSituacao.textContent = "Parabéns " + nome + "! Você foi Aprovado(a)";
        outSituacao.style.color = "blue";
    } else {
        outSituacao.textContent = "Ops " + nome + "... Você foi Reprovado(a)";
        outSituacao.style.color = "red";
    }
}