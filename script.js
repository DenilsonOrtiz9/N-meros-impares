let sumaImpares = 0;
let sumaPares = 0;
let cantidadPares = 0;

let numero;

do {
  numero = Number(prompt("Ingresa un número (0 para salir):"));

  // Validación
  if (!isNaN(numero) && numero !== 0) {
    if (numero % 2 === 0) {
      sumaPares += numero;
      cantidadPares++;
    } else {
      sumaImpares += numero;
    }
  }

} while (numero !== 0);

let promedioPares = cantidadPares > 0 ? (sumaPares / cantidadPares) : 0;

let resultadoTexto = `🔢 Suma de impares: ${sumaImpares}\n📊 Promedio de pares: ${promedioPares.toFixed(2)}`;

document.getElementById("resultado").textContent = resultadoTexto;
