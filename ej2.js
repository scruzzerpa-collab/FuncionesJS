function calculadora(num1, num2, opc) {
    let resultado
    switch (opc) {
        case 1:
            resultado = num1 + num2
            break
        case 2:
            resultado = num1 - num2
            break
        case 3:
            resultado = num1 * num2
            break
        case 4:
            resultado = num1 / num2
            break
        default:
            console.log("no es una opcion")
            return
    }
    console.log("El resultado es: ", resultado)
}
let num1 = parseInt(prompt("Ingresa un numero:"))
let num2 = parseInt(prompt("Ingresa otro numero:"))
let opc = parseInt(prompt("Ingresa la opcion 1:suma 2:resta 3:multiplicacion 4:divicion"))
calculadora(num1, num2, opc)