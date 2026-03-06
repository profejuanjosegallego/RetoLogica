public class InvoiceManager {

    public static void main(String[] args) {
        int n = 4;
        long[] prices = {50000, 70000, 30000, 10000}; 
        long shippingCost = 12000;
        
        String inputCoupon = "DESC20"; 

        processDynamicInvoice(n, prices, inputCoupon, shippingCost);
    }

    public static void processDynamicInvoice(int n, long[] prices, String coupon, long shipping) {
        long subtotal = 0;
        for (int i = 0; i < n; i++) {
            subtotal += prices[i];
        }

        double discountAmount = 0;
        long finalShipping = shipping;

        switch (coupon) {
            case "DESC10":
                discountAmount = subtotal * 0.10;
                break;

            case "DESC20":
                if (subtotal >= 200000) {
                    discountAmount = subtotal * 0.20;
                } else {
                    discountAmount = 0;
                }
                break;

            case "FREESHIP":
                finalShipping = 0;
                break;

            case "NONE":
            default:
                discountAmount = 0;
                break;
        }

        double baseValue = subtotal - discountAmount;
        long iva = Math.round(baseValue * 0.19);
        long total = (long) baseValue + iva + finalShipping;

        printResult(subtotal, (long) discountAmount, iva, total);
    }

    private static void printResult(long sub, long desc, long tax, long tot) {
        System.out.println("SUBTOTAL " + sub);
        System.out.println("DESCUENTO " + desc);
        System.out.println("IVA " + tax);
        System.out.println("TOTAL " + tot);
    }
}