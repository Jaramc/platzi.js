// ===OPERADORES LOGICOS===

// Operadores lógicos en JavaScript:

// && (AND lógico): Retorna true solo si AMBAS condiciones son verdaderas
// Si un valor y otro son verdaderos, entonces la expresión completa es verdadera

// || (OR lógico): Retorna true si AL MENOS UNA de las condiciones es verdadera
// Si al menos uno de los valores es verdadero, la expresión completa es verdadera

// ! (NOT lógico): Invierte el valor booleano
// no - Convierte true en false, y false en true

// Declaración de variables para ejemplos
const a = 10;        // Variable numérica
const b = 20;        // Variable numérica
const c = '10';      // Variable de tipo string (cadena de texto)

// Ejemplo de expresión lógica combinada:
// Esta expresión evalúa: (a == b) && (a === c)
// Primero: a == b → 10 == 20 → false (comparación de igualdad)
// Segundo: a === c → 10 === '10' → false (comparación estricta: número vs string)
// Resultado: false && false → false
console.log("Resultado de (a == b && a === c):", a == b && a === c); 
console.log("Resultado de (a != b || a === c):", a != b || a === c); 
console.log("Resultado de (!(a === c)):", !(a === c)); 