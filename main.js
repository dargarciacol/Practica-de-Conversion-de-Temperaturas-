let temperatura;

do {
    temperatura = Number(prompt("Ingrese la temperatura en grados Celsius:"));

    if (isNaN(temperatura)) {
        alert("Error. Debe ingresar un número.");
    }

} while (isNaN(temperatura));

let fahrenheit = (temperatura * 9 / 5) + 32;
let kelvin = temperatura + 273.15;

console.log("Grados Kelvin: " + kelvin);
console.log("Grados Fahrenheit: " + fahrenheit);

document.write("<h2>Resultados</h2>");
document.write("<p>Grados Kelvin: " + kelvin + "</p>");
document.write("<p>Grados Fahrenheit: " + fahrenheit + "</p>");