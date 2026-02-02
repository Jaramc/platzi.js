// Conversión Explícita de Tipos (Explicit Type Casting)

// Conversión de string a número entero
const string = '42'                    // Variable con valor de texto (string)
const integer = parseInt(string)       // parseInt() convierte el string a número entero
console.log(integer)                   // Imprime: 42 (como número)
console.log(typeof integer)            // Imprime: "number" (tipo de dato)

// Conversión de string a número decimal (float)
const stringdecimal = '3.14'           // Variable con valor decimal como texto
const float = parseFloat(stringdecimal) // parseFloat() convierte el string a número decimal
console.log(float)                     // Imprime: 3.14 (como número decimal)
console.log(typeof float)              // Imprime: "number" (tipo de dato)

// Conversión de binario (string) a decimal
const binary = '101010010'                  // Número binario como string
const decimal = parseInt(binary, 2)    // parseInt(valor, base) - convierte binario (base 2) a decimal
console.log(decimal)                   // Imprime: 10 (equivalente decimal de 1010 binario)
console.log(typeof decimal)            // Imprime: "number" (tipo de dato)


// Implicit Type Casting

const suma = '5' + 6
console.log(suma)

const sumWithBoolean = '3' + true
console.log(sumWithBoolean)

const SumWhithNumber = 2 + true
console.log(SumWhithNumber)

const stringValue = '10'
const numberValue = 10
const booleanValue = true
console.log('--------------')
console.log( stringValue + stringValue)    // CONCATENACIÓN: '10' + '10' = '1010' (string + string)
console.log(stringValue + numberValue)     // CONCATENACIÓN: '10' + 10 = '1010' (string + number → string)
console.log(stringValue + booleanValue)    // CONCATENACIÓN: '10' + true = '10true' (string + boolean → string)
console.log('=====================')
console.log(numberValue + numberValue)     // SUMA: 10 + 10 = 20 (number + number)
console.log(numberValue + stringValue)     // CONCATENACIÓN: 10 + '10' = '1010' (number + string → string)
console.log(numberValue + booleanValue)    // SUMA: 10 + true = 11 (number + boolean, true = 1)
console.log('=====================')
console.log(booleanValue + booleanValue)   // SUMA: true + true = 2 (boolean + boolean, true = 1)
console.log(booleanValue + stringValue)    // CONCATENACIÓN: true + '10' = 'true10' (boolean + string → string)
console.log(booleanValue + numberValue)    // SUMA: true + 10 = 11 (boolean + number, true = 1)


const numero = '596'
const numeroConvertido = parseInt(numero)

console.log('*****************')
console.log(typeof numero)
console.log(typeof numeroConvertido)