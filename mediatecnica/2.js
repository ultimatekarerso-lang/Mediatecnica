let adulto = false
let estudiante = true
let data = document.getElementById("data")
if(adulto || estudiante){
    data.innerHTML += "es verdadero"
}else{
    data.innerHTML += "es falso"
}