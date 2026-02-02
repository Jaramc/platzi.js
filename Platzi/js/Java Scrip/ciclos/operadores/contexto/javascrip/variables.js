// <u>Var:</u> Es una forma antigua de declarar variables en JavaScript.

//<u>Let: </u> Es una forma moderna de declarar variables en JavaScript.

//<u>Const:</u> Es otra forma moderna de declarar variables en JavaScript, 
// utilizada cuando no quieres que el valor de la variable cambie.//

var nombre = 'Ximena'
console.log(nombre)

let cajaDeXimena = 'Jupiter'
console.log(cajaDeXimena)

const edadDeXimena = 22
console.log(edadDeXimena)


// Buenas Prácticas en Nombramiento de Variable

// Lo No permitido

let c= 'jupiter'
let cdx = 'jupiter'
let pcXimena = 'jupiter'
let c, cda, 
    pcx 
// no ser tan ambiguo, c es caja, en un tiempo no se que es caja, cdx caja de ximena o pc primera caja, se puede confundir con el portatil

// Lo permitido

let primeraCajaDeXimena = 'Jupiter'  // muy largo pero se entiende
let urlDelUsuario = 'https://www.google.com'
let idDelUsuario = '1001136060'
