// Tipo de dato: string

let string1 = 'Saludos terrícolas'
let string2 = "Yo en ocasiones me pregunto si esto sí es lo mío, pero como que sí"
let string3 = `${string1}, ¡veo que siguen con eso de las redes sociales! ` // Con las comillas invertidas (template literals) se pueden agregar, llamar o complementar más variables
let string4 = string1 + ' ' + string2

// console.log(string1)
// console.log(string2)
// console.log(string3)
// console.log(string4)

let frese = 'Saludos terrícolas, ¿Alguna nueva moda Interesante por aquI?'
console.log(frese.length) // length para contar la cantidad de caracteres
console.log(frese.toLowerCase()) // toLowerCase() convierte todos los caracteres de una cadena de texto a minúsculas
console.log(frese.toUpperCase()) // toUpperCase() convierte todos los caracteres a mayúsculas
console.log(frese.substring(0, 18)) // substring() extrae una porción del string desde el índice 0 hasta el 17