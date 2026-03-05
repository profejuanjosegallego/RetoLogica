package com.example;

import java.util.ArrayList;
import java.util.List;

public class Precio {
    static List<Integer> ordenar(List<Integer> precios){
        
            for (int i = 0; i < precios.size(); i++) {
                if (precios.get(i) >= 1 && precios.get(i) <= 1000000 && precios.get(i) >= 0
                        && precios.get(i) <= Math.pow(10, 9)) {
                    for (int j = 0; j < precios.size() - 1; j++) {
                        if (precios.get(j) < precios.get(j + 1)) {
                            int indice = precios.get(j);
                            precios.set(j, precios.get(j + 1));
                            precios.set(j + 1, indice);

                        }
                    }
                }

            }
            return precios;
    }
    public static void main(String[] args) {
        // int[] precios = {100, 250, 500, 1200, 75};
        List<Integer> precios = new ArrayList<>(List.of(100, 250, 500, 1200, 75));
        if (precios.size() < 3) {
            for (int l = 0; l < precios.size(); l++) {
                System.out.println(precios.get(l));
            }
        } else {
            List<Integer> listaordenada = ordenar(precios); 
            for(int i=0; i<3; i++){
                System.out.println(listaordenada.get(i));
            }
        }
    }

}
