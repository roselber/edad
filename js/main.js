function datos(){
n = document.getElementById("n").value
e = document.getElementById("e").value
if (e >= 18){
    d = "mayor de edaad"
} else{
d = "menor de edad"
}
alert("nombre: " + n + "\n edad: " + e + "\n usted " + d)

document.getElementById("respuesta").value = "nombres: " + n + " edad: " + e + "usted " + d
}