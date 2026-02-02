// switch(expresion) {
//     case valor1:
//         // Codigo a ejecutar
//         break;
//     case valor2:
//     //Codigo a ejecutar
//     break;
//     case valor1:
//         // Codigo a ejecutar
//         break;
//     case valor2:
//     //Codigo a ejecutar
//     break;
//     case valor1:
//         // Codigo a ejecutar
//         break;
//     case valor2:
//     //Codigo a ejecutar
//     break;
//     case valor1:
//         // Codigo a ejecutar
//         break;
//     case valor2:
//     //Codig
// }

let expresion = 'Uvas'

switch(expresion) {
    case "Naranjas":
    console.log("Las naranjas cuestan $40 el kilo")
    break;
    case "Manzanas":
    console.log('Las anzanas cuesta $50 el kilo')
    case "Peras":
    console.log("Las naranjas cuestan $40 el kilo")
    break;
    case "Mangos":
    console.log('Las anzanas cuesta $50 el kilo')
    case "Kiwis":
    case "Bananas":
    case "uvas":
    console.log("Los Kiwis, bananas y uvas cuestan $60 el kilo")
    break;
    default:
    console.log(`Lo siento no contamos con ${expresion}`);

}

console.log("Hay algo mas que desees?");