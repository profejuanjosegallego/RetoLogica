public class Main {

    public static void main(String[] args) {

        int[] prices = {100, 200, 150, 300, 250, 50};

        int[] result = getTopThree(prices);
        System.out.println("Top three prices:");
        for (int price : result) {
            System.out.println(price);
        }

    }

    private static int[] getTopThree(int[] prices) {
        if (prices.length == 0) {
            return new int[0];
        }
        int first = Integer.MIN_VALUE;
        int second = Integer.MIN_VALUE;
        int third = Integer.MIN_VALUE;

        for (int price : prices) {
            if (price > first) {
                third = second;
                second = first;
                first = price;

            } else if (price > second) {
                third = second;
                second = price;

            } else if (price > third) {
                third = price;
            }
        }
        if (prices.length == 1) {
            return new int[]{first};
        } else if (prices.length == 2) {
            return new int[]{first, second};
        } else {
            return new int[]{first, second, third};
        }
    }
}
