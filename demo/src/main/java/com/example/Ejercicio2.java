package com.example;

public class Ejercicio2 {

    public static void main(String[] args) {

    int precios [] = {10, 5 , 20, 45, 100, 16, 8, 32};

        String cupon = "DESC10";
        int envio = 5000;
        int subtotal = calcularSuma(precios);
        double descuentoDecimal = 0;

        if (cupon.equals("DESC10")) {
            descuentoDecimal = subtotal * 0.10;
        } else if (cupon.equals("DESC20") && subtotal >= 200000) {
            descuentoDecimal = subtotal * 0.20;
        } else if (cupon.equals("FREESHIP")) {
            envio = 0;
        }

        int descuentoFinal = (int) descuentoDecimal;
        double base = subtotal - descuentoDecimal;
        int iva = (int) Math.round(base * 0.19);
        int total = (int) base + iva + envio;

        System.out.println("SUBTOTAL " + subtotal);
        System.out.println("DESCUENTO " + descuentoFinal);
        System.out.println("IVA " + iva);
        System.out.println("TOTAL " + total);
}

    public static int calcularSuma(int[] arreglo) {
        int suma = 0;
        for (int i = 0; i < arreglo.length; i++) {
            suma += arreglo[i];
        }
        return suma;
    }
}