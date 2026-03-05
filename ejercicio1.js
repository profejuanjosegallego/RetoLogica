/*## Ejercicio 1 (Básico) 

### Descripción
Dado un arreglo de enteros `precios`, encuentra los **3 precios más altos** y muéstralos en **orden descendente**.

- Si el arreglo tiene menos de 3 elementos, devuelve **todos** los elementos ordenados de mayor a menor.
- **No está permitido usar** funciones de ordenamiento del lenguaje:
  - JavaScript: `Array.sort()`
  - Java: `Arrays.sort()` / `Collections.sort()`

### Objetivo de aprendizaje
- Recorrer arreglos
- Comparar valores
- Mantener el “Top 3” actualizado con lógica condicional
- Modularizar en funciones (por ejemplo: insertar en top)

### Restricciones
- `1 ≤ n ≤ 100000`
- `0 ≤ precios[i] ≤ 10^9`*/

function InsertarEnTop(arrPrecios) {
  if (arrPrecios.length < 3) {
  if (arrPrecios.length == 1) {
    return [arrPrecios[0]];
  }

  let primero = arrPrecios[0];
  let segundo = arrPrecios[0];

  for (let i = 0; i < arrPrecios.length; i++) {
    if (arrPrecios[i] > primero) {
      primero = arrPrecios[i];
    }
  }

  for (let i = 0; i < arrPrecios.length; i++) {
    if (arrPrecios[i] < primero && arrPrecios[i] > segundo) {
      segundo = arrPrecios[i];
    }
  }

  return [primero, segundo];
}

  let primero = arrPrecios[0];

  for (let i = 0; i < arrPrecios.length; i++) {
    if (arrPrecios[i] > primero) {
      primero = arrPrecios[i];
    }
  }

  let segundo = arrPrecios[0];

  for (let i = 0; i < arrPrecios.length; i++) {
    if (arrPrecios[i] > segundo && arrPrecios[i] < primero) {
      segundo = arrPrecios[i];
    }
  }

  let tercer = arrPrecios[0];

  for (let i = 0; i < arrPrecios.length; i++) {
    if (arrPrecios[i] > tercer && arrPrecios[i] < segundo) {
      tercer = arrPrecios[i];
    }
  }
  return [primero, segundo, tercer];
}

console.log(InsertarEnTop([10, 20, 5, 30, 15]));
console.log(InsertarEnTop([1, 3]));
console.log(InsertarEnTop([100]));
