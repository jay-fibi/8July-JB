"""Quick validation tests for calculator.py"""

from calculator import evaluate, format_result

# --- valid expressions ---
cases = {
    "2+3*4": 14,
    "(2+3)*4": 20,
    "10/4": 2.5,
    "7%3": 1,
    "-5+8": 3,
    "2*-3": -6,
    "100/10/2": 5,
    "3.5+1.5": 5,
    "0.1+0.2": 0.1 + 0.2,
}
for expr, expected in cases.items():
    got = evaluate(expr)
    assert got == expected, f"{expr}: expected {expected}, got {got}"
    print(f"OK  {expr} = {format_result(got)}")

# --- error handling ---
def expect_error(expr, kinds, label):
    try:
        evaluate(expr)
    except kinds as exc:
        print(f"OK  {label} rejected: {type(exc).__name__}")
        return
    raise AssertionError(f"{label} should have raised {kinds}")

expect_error("1/0", (ZeroDivisionError,), "division by zero")
expect_error("abc", (ValueError, SyntaxError), "invalid input 'abc'")
expect_error("__import__('os')", (ValueError, SyntaxError), "code injection")
expect_error("2+", (ValueError, SyntaxError), "dangling operator")
expect_error("", (ValueError,), "empty expression")
expect_error("[1,2,3]", (ValueError, SyntaxError), "list literal")

print("\nAll calculator tests passed!")
