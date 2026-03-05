/*## Ejercicio 3 (Avanzado) 

### Descripción
Tienes una lista de mediciones por minuto de un sistema (CPU, latencia, ventas por minuto… etc).  
El equipo de monitoreo quiere detectar **picos** y generar un reporte rápido.

---

### Reglas
Dado un arreglo de enteros `m[]` (mediciones), debes:

1) Construir un arreglo `inv[]` que sea `m[]` pero **invertido**.
2) Calcular:
   - `total` (suma)
   - `promedio` (redondeado al entero más cercano, 0.5 hacia arriba)
   - `max` y `min`
3) Detectar los **picos**:
   - Un índice `i` es pico si:
     - `0 < i < n-1`
     - y `m[i] > m[i-1]` **y** `m[i] > m[i+1]`
4) Imprimir:
   - La cantidad de picos
   - Los índices de picos (en orden ascendente)
   - El “pico más fuerte”: el pico con mayor valor `m[i]`
     - Si hay empate, el de menor índice

---
### Salida (en este orden)
1. `INV:` seguido de `inv[]`
2. `TOTAL: X`
3. `PROMEDIO: Y`
4. `MAX: A`
5. `MIN: B`
6. `PICOS: k`
7. `INDICES_PICOS:` lista de índices (o `NONE` si no hay)
8. `PICO_MAS_FUERTE:` índice del pico más fuerte (o `-1` si no hay)

---
### Restricciones
- `1 ≤ n ≤ 100000`
- `-10^9 ≤ m[i] ≤ 10^9` */

function analizarMediciones(m) {

  let inv = [];

  for (let i = m.length - 1; i >= 0; i--) {
    inv.push(m[i]);
  }

  let total = 0;

  for (let i = 0; i < m.length; i++) {
    total = total + m[i];
  }

  let promedio = total / m.length;
  promedio = Math.round(promedio);

  let max = m[0];

  for (let i = 0; i < m.length; i++) {
    if (m[i] > max) {
      max = m[i];
    }
  }

  let min = m[0];

  for (let i = 0; i < m.length; i++) {
    if (m[i] < min) {
      min = m[i];
    }
  }

  console.log("*************************");
  console.log("INV: " + inv);
  console.log("TOTAL: " + total);
  console.log("PROMEDIO: " + promedio);
  console.log("MAX: " + max);
  console.log("MIN: " + min);
  console.log("*************************"  + "\n");

}

analizarMediciones([1, 3, 2, 5, 1, 4, 2]);
analizarMediciones([1, 2, 3, 4, 5]);
analizarMediciones([5, 5, 5]);