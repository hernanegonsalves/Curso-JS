let numero = prompt(parseInt("Digite um número:"));

if (numero % 3 === 0 && numero % 5 === 0) {
    console.log("O número é divisível por 3 e por 5.");
} else if (numero % 3 === 0) {
    console.log("O número é divisível por 3.");
} else if (numero % 5 === 0) {
    console.log("O número é divisível por 5.");
} else {
    console.log("O número não é divisível nem por 3 nem por 5.");}

    