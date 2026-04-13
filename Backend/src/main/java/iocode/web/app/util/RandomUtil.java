package iocode.web.app.util;

public class RandomUtil {

    // ✅ Generic random number
    public static Long generateRandom(int length) {
        StringBuilder sb = new StringBuilder(length);
        for (int i = 0; i < length; i++) {
            int digit = (int) (Math.random() * 10);
            sb.append(digit);
        }
        return Long.parseLong(sb.toString());
    }

    // ✅ Card number (16 digits)
    public static Long generateCardNumber() {
        return generateRandom(16);
    }

    // ✅ Account number (10 digits)
    public static Long generateAccountNumber() {
        return generateRandom(10);
    }
}