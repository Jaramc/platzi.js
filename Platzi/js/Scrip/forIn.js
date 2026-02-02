 /*
 for in ---> object

 propiedades = valor 

 array, string

 item

 for (variable in objeto) {
 
 codigo}


 */

 const listaDeCompras = {
    manzana: 5,
    peras: 6,
    uvas: 3,
    arandanos: 7,
    bananos: 6
 };

 for ( fruta in listaDeCompras) {
    console.log(fruta);
    
 }

    for (fruta in listaDeCompras) {
        console.log(`${fruta} : ${listaDeCompras[fruta]}`);
        
    }

    for (fruta of listaDeCompras) {
        console.log(fruta);
        
    }