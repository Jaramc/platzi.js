/* las funciones puras son más predecibles y fáciles de depurar ya que no tienen 
efectos secundarios

las funciones impuras pueden ejecutar variables globales pero su predictibilidad es menor

las funciones puras son ideales para procesamiento de datos y lógica sin efectos secundarios,
mientras que las funciones impuras se utilizan para tareas que requieren interacción 
con el entorno externo. */

// ===========Efectos secundarios

// ===========Funciones puras ========
// 1. Modificar variables globales
// 2. Modificar parametros
// 3. Solicitud HTTP
// 4. Imprimir mensajes en pantalla o en consola
// 5. Manipulacion del Dom
// 6. Obtener la hora actual


//Funcion pura
function sum (a, b) {
    return a + b
}


//Funcion inpura
function sum (a, b) {
    console.log('A: ',a );
    
    return a + b

}


let total = 0

function sumWithSideEffect () {
    total += a
    return total
}

function square(x) {
    return x * x
}

function addTen (y) {
    return y + 10
}

const number = 5
const finalPrice = addTen(square(number))
console.log(finalPrice);
