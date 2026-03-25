function Calcular(){
    var inNum = document.getElementById("inNum");
    var num = Number(inNum.value)
    if(num%2==0){
        alert("O número "+num+" é Par")
    } else{
        alert("O número "+num+" é Ímpar")
    }
}