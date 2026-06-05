const limpiar = document.getElementById("limpiar")
const borrar = document.getElementById("borrar")
const porcentaje = document.getElementById("porcentaje")
const dividir = document.getElementById("dividir")
const siete = document.getElementById("siete")
const ocho = document.getElementById("ocho")
const nueve = document.getElementById("nueve")
const multiplicar = document.getElementById("multiplicar")
const cuatro = document.getElementById("cuatro")
const cinco = document.getElementById("cinco")
const seis = document.getElementById("seis")
const restar = document.getElementById("restar")
const uno = document.getElementById("uno")
const dos = document.getElementById("dos")
const tres = document.getElementById("tres")
const sumar = document.getElementById("sumar")
const cero = document.getElementById("cero")
const decimal = document.getElementById("decimal")
const igual = document.getElementById("igual")
const resultado = document.getElementById("resultado")


limpiar.addEventListener("click", function() {
    resultado.value = "0"
})

borrar.addEventListener("click", function() {
    if (resultado.value.length > 1) {
        resultado.value = resultado.value.slice(0, -1)
    } else {
        resultado.value = "0"
    }
})

function agregarNumero(numero) {
    if (resultado.value === "0") {
        resultado.value = numero
    } else {
        resultado.value += numero
    }
}

uno.addEventListener("click", function() {agregarNumero("1")})
dos.addEventListener("click", function() {agregarNumero("2")})
tres.addEventListener("click", function() {agregarNumero("3")})
cuatro.addEventListener("click", function() {agregarNumero("4")})
cinco.addEventListener("click", function() {agregarNumero("5")})
seis.addEventListener("click", function() {agregarNumero("6")})
siete.addEventListener("click", function() {agregarNumero("7")})
ocho.addEventListener("click", function() {agregarNumero("8")})
nueve.addEventListener("click", function() {agregarNumero("9")})
cero.addEventListener("click", function() {agregarNumero("0")})


function agregarOperador(operador){
    if (resultado.value !== "0" && !isNaN(resultado.value.slice(-1))) {
        resultado.value += operador
    } else {
        alert("El formato no es valido!")
    }
}

dividir.addEventListener("click", function() {agregarOperador("/")})
multiplicar.addEventListener("click", function() {agregarOperador("*")})
restar.addEventListener("click", function() {agregarOperador("-")})
sumar.addEventListener("click", function() {agregarOperador("+")})


decimal.addEventListener("click", function() {
    if (!resultado.value.includes(".")) {
        resultado.value += "."
    }
})

igual.addEventListener("click", function() {
    try {
        if (resultado.value.includes("/0")) {
            throw new Error("División por cero")
        }
        resultado.value = eval(resultado.value)

        setTimeout(function () {
            resultado.value = "0"
        }, 2000)

    } catch (error) {
        alert("Error en la expresión!")
    }  
})

porcentaje.addEventListener("click", function() {
    resultado.value = parseFloat(resultado.value) / 100
})