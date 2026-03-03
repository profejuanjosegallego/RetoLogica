let n = parseInt(prompt("Cantida de productos "));
let subtotal = 0;

while(n => 1 && n <= 100000){
for (let i = 0; i < n; i++) {
    subtotal += parseInt(prompt("precio del producto "));
}

let cupon = prompt("Cupon (DESC10, DESC20, FREESHIP, NONE) ");
let envio = parseInt(prompt("Costo de envio "));

//proceso

let descuento = 0;
if (cupon === "DESC10"){
    descuento = subtotal * 0.10;
}else if (cupon === "DESC20"){
    descuento = subtotal * 0.20;
}else if(Cupon === "FREESHIP"){
    envio = 0;
}

let total = subtotal + envio;

}

//imprimir

console.log("Subtotal: " + subtotal);
console.log("descuento: " + descuento);
console.log("Iva: " + iva);
console.log("Total: " + total);