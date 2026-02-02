/*
OPERADORES DE COMPARACIÓN EN JAVASCRIPT
Estos operadores permiten comparar valores y retornan un valor booleano (true o false)
*/

// == (Igualdad): Compara si dos valores son iguales, realizando conversión de tipos
// Si algo es igual a otra cosa (permite conversión automática de tipos)

// === (Igualdad estricta): Compara valor Y tipo de dato sin conversión
// Si algo es igual a algo genera una verificación estricta (sin conversión de tipos)

// != (Desigualdad): Compara si dos valores son diferentes, con conversión de tipos
// Si esto es diferente retorna verdadero, si son iguales retorna false

// !== (Desigualdad estricta): Compara si son diferentes en valor O tipo de dato
// Este valor es diferente a este valor en el contenido o en el tipo de dato

// > (Mayor que): Verifica si el valor de la izquierda es mayor al de la derecha
// Mayor

// < (Menor que): Verifica si el valor de la izquierda es menor al de la derecha
// menor

// >= (Mayor o igual que): Verifica si es mayor O igual
// Mayor o igual

// <= (Menor o igual que): Verifica si es menor O igual
// Menor o igual

// Declaración de variables para ejemplos de comparación
const a = 10;        // Variable numérica: número 10
const b = 20;        // Variable numérica: número 20
const c = '10';      // Variable string: cadena de texto "10"

// Ejemplos de comparaciones con resultados:
console.log("a == b:", a == b);     // 10 == 20 → false (números diferentes)
console.log("a === c:", a === c);   // 10 === '10' → false (número vs string)
console.log("a != b:", a != b);     // 10 != 20 → true (son diferentes)
console.log("a !== c:", a !== c);   // 10 !== '10' → true (diferente tipo de dato)
console.log("a < b:", a < b);       // 10 < 20 → true (10 es menor que 20)