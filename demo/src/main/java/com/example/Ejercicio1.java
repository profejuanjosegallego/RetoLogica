package com.example;

import java.util.Arrays;
import java.util.Collections;

public class Ejercicio1 {
    public static void main(String[] args) {

        Double[] precios = {2.500, 3.000, 65.000, 2.800, 4.350, 16.000, 127.400, 7.000, 525.210};

        Arrays.sort(precios, Collections.reverseOrder());
        System.out.println("Lista de todos los números en orden descendente:" +Arrays.toString(precios));

        System.out.println("Top 3 de los precios más altos: ");
        for (int i = 0; i < 3 && i < precios.length; i++) {
            System.out.println(precios[i]);
        }
    }
}
