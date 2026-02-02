// Esta función calcula el precio final después de aplicar un descuento
function calvuleDiscounterPrice (price, discountPercentega) {
    // Calcula cuánto dinero es el descuento (precio × porcentaje ÷ 100)
    const discount = (price * discountPercentega) / 100
    
    // Resta el descuento del precio original para obtener el precio final
    const priceWhitDIscount = price - discount

    // Devuelve el precio con descuento aplicado
    return priceWhitDIscount

}

// El precio original del producto (lo que cuesta sin descuento)
const originaPrice = 1000

// El porcentaje de descuento que vamos a aplicar (15%)
const discounPercentega = 15

// Llamamos a la función para calcular el precio final
// Le pasamos el precio original y el porcentaje de descuento
const finalPrice = calvuleDiscounterPrice(originaPrice, discounPercentega)

// Mostramos los resultados en la consola
console.log('Original Price: $' + originaPrice);     // Muestra: Original Price: $1000
console.log('Discount: ' + discounPercentega);       // Muestra: Discount: 15
console.log('Price with discount: $' + finalPrice);  // Muestra: Price with discount: $850
