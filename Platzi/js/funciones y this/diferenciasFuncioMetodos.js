// Capacidades que tienen las funciones al igual que otros objectos

// 1. Pasar funciones como argumentos -> callback
/*
function a () {}
function b (a) {}
b(a)

//Retonar funciones

function a () {
    function b () {}
    return b
}

// Asignar funciones a variables ---> Exprecion de funcion

const a = function() {}

// Tener propiedades y metodos 

function a () {}
const obj = {}
a.call(obj)

// Anidar funciones --> Nested functions

function a () {
    function b () {
        function c (){

        }
        c()
    }
    b()
}
a()
*/
// Almacenar funciones en objeto se le conoce como metodo

const rocket = {
    name : 'Falcon 9',
    launchMessage: function launchMessage () {
        console.log('🌟');
        
    }
}

rocket.launchMessage()