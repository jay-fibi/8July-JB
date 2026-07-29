import java.util.Scanner;

/**
 * A simple console calculator.
 *
 * Supported operators: + - * / % ^
 * Type 'q' at the operator prompt to exit.
 *
 * Compile: javac Calculator.java
 * Run:     java Calculator
 */
public class Calculator {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.println("=== Simple Calculator ===");
        System.out.println("Operators: +  -  *  /  %  ^   (type 'q' to quit)");

        while (true) {
            System.out.print("\nOperator: ");
            if (!scanner.hasNext()) {
                break; // end of input (e.g. piped input finished)
            }
            String operator = scanner.next().trim();

            if (operator.equalsIgnoreCase("q") || operator.equalsIgnoreCase("quit")) {
                break;
            }

            if (!isSupported(operator)) {
                System.out.println("Unknown operator '" + operator + "'. Use + - * / % ^ or q to quit.");
                continue;
            }

            Double first = readNumber(scanner, "First number : ");
            if (first == null) {
                break;
            }

            Double second = readNumber(scanner, "Second number: ");
            if (second == null) {
                break;
            }

            try {
                double result = calculate(first, second, operator);
                System.out.printf("Result: %s %s %s = %s%n",
                        format(first), operator, format(second), format(result));
            } catch (ArithmeticException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }

        System.out.println("\nGoodbye!");
        scanner.close();
    }

    /** Performs the arithmetic for the given operator. */
    static double calculate(double a, double b, String operator) {
        switch (operator) {
            case "+":
                return a + b;
            case "-":
                return a - b;
            case "*":
                return a * b;
            case "/":
                if (b == 0) {
                    throw new ArithmeticException("cannot divide by zero");
                }
                return a / b;
            case "%":
                if (b == 0) {
                    throw new ArithmeticException("cannot take remainder with zero");
                }
                return a % b;
            case "^":
                return Math.pow(a, b);
            default:
                throw new IllegalArgumentException("Unsupported operator: " + operator);
        }
    }

    private static boolean isSupported(String operator) {
        return operator.equals("+") || operator.equals("-") || operator.equals("*")
                || operator.equals("/") || operator.equals("%") || operator.equals("^");
    }

    /** Keeps prompting until a valid number is entered; returns null if input ends. */
    private static Double readNumber(Scanner scanner, String prompt) {
        while (true) {
            System.out.print(prompt);
            if (!scanner.hasNext()) {
                return null;
            }
            String token = scanner.next();
            try {
                return Double.parseDouble(token);
            } catch (NumberFormatException e) {
                System.out.println("'" + token + "' is not a valid number. Try again.");
            }
        }
    }

    /** Prints whole numbers without a trailing ".0". */
    private static String format(double value) {
        if (value == Math.floor(value) && !Double.isInfinite(value)) {
            return String.valueOf((long) value);
        }
        return String.valueOf(value);
    }
}
