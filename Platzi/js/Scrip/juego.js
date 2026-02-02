const NumeroSecreto = (Math.floor(Math.random() + Date.now() % 1000) * 1 ) % 10 + 1
const NumerodelJugador = parseInt(prompt('Adivina el numero entre el 1 y el 10 : '))

if (NumerodelJugador >10 || NumerodelJugador <=0 ) {
    alert('Numero invalido')
}
else {
if ( NumeroSecreto ===  NumerodelJugador){
    alert('Felicidades adivinaste el numero')
} else {
    alert(`No adivinaste, intentalo de nuevo, el numero era ${NumeroSecreto}`)
}}
console.log(Date.now())