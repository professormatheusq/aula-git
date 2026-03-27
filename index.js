const _ = require('lodash');

const numeros = [1, 2, 3, 4, 5];
const embaralhado = _.shuffle(numeros);

console.log("Original:", numeros);
console.log("Embaralhado:", embaralhado);