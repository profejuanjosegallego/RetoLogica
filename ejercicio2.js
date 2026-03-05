/*## Ejercicio 2 (Medio) 

### Descripción
Construye un programa que calcule una factura a partir de una lista de precios, un cupón y un costo de envío.

Reglas:
1. `subtotal = suma(precios)`
2. Aplicar cupón:
   - `"DESC10"`: descuento del 10% sobre el subtotal
   - `"DESC20"`: descuento del 20% sobre el subtotal **solo si** `subtotal >= 200000`
   - `"FREESHIP"`: el envío queda en `0` (sin descuento al subtotal)
   - `"NONE"`: sin cambios
3. `base = subtotal - descuento`
4. `iva = 19%` de `base` **(sin incluir envío)**
5. El `iva` debe **redondearse al entero más cercano** (0.5 hacia arriba)
6. `total = base + iva + envio`


### Objetivo de aprendizaje
- Recorrer arreglos con ciclos (`for` / `while`) y controlar límites (`0`, `n-1`)
- Usar condicionales para comparar valores y construir lógica (detección de picos)
- Crear y usar funciones para separar responsabilidades (invertir, sumar, max/min, picos)
- Manipular arreglos: invertir, generar listas de resultados (índices)
- Realizar cálculos básicos con cuidado de tipos numéricos y redondeo del promedio

### Entrada
1. Entero `n`
2. `n` enteros (precios)
3. String `cupon`
4. Entero `envio`

### Salida
Imprimir exactamente 4 líneas:
- `SUBTOTAL X`
- `DESCUENTO Y`
- `IVA Z`
- `TOTAL T`

### Restricciones
- `1 ≤ n ≤ 100000`
- `0 ≤ precios[i], envio ≤ 10^9`
- `cupon ∈ {NONE, DESC10, DESC20, FREESHIP}`
---*/


function calcularFactura(precios, cupon, envio) {

  let subtotal = 0;

  for (let i = 0; i < precios.length; i++) {
    subtotal = subtotal + precios[i];
  }

  let descuento = 0;

  if (cupon == "DESC10") {
    descuento = subtotal * 0.10;
  }

  if (cupon == "DESC20") {
    if (subtotal >= 200000) {
      descuento = subtotal * 0.20;
    }
  }

  if (cupon == "FREESHIP") {
    envio = 0;
  }

  if (cupon == "NONE") {
    descuento = 0;
  }

  let base = subtotal - descuento;

  let iva = base * 0.19;
  iva = Math.round(iva);

  let total = base + iva + envio;

  console.log("*************************");
  console.log("SUBTOTAL X " + subtotal);
  console.log("DESCUENTO Y " + descuento);
  console.log("IVA Z " + iva);
  console.log("TOTAL T " + total);
  console.log("*************************"  + "\n");
}

calcularFactura([50000, 30000, 20000], "DESC10", 5000);
calcularFactura([150000, 100000], "DESC20", 10000);
calcularFactura([10000, 20000], "FREESHIP", 8000);
calcularFactura([10000], "NONE", 5000);