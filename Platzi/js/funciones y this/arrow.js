// Arrow function

const greeting = function (name) {
    return `Hi, ${name}`
}


const newgreeting = (name) => {
    return `Hi, ${name}`

} 

// Funcion sempla - implicit returns

const newGreeting = name => `Hi, ${name}`
const newGreetingconparentesis = (name, lastName) => `Hi, I'm ${name} ${lastName}`

// Lexical Binding

const finctionalCharacter = {
    name: 'Uncle Ben',
    messageWithTraditionalFunction: function (message) {
        console.log(`${this.name} says: ${message}`)
    },

    messageWithTraditionalFunction: function (message) {
        console.log(`${this.name} says: ${message}`);
    }
}

finctionalCharacter.messageWithTraditionalFunction('With reat power comes great responsability.')