function Multa(){
    var inVP = document.getElementById("inVP");
    var inVC = document.getElementById("inVC");

    var vp = Number(inVP.value);
    var vc = Number(inVC.value);

    if(vc<=vp){
        alert("Sem multa!");
    } else if(vc<=vp*1.20){
        alert("Multa leve!");
    } else {
        alert("Multa grave!");
    }
}