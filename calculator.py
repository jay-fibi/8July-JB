"""
Calculator - a simple GUI calculator built with Python's tkinter.

Features:
    - Basic arithmetic: + - * / % and parentheses
    - Safe expression evaluation (no raw eval())
    - Keyboard support (digits, operators, Enter, Backspace, Escape)
    - Clear (C) and backspace buttons
    - CLI fallback: run with --cli for a terminal calculator

Run:
    python calculator.py          # GUI mode
    python calculator.py --cli    # terminal mode
"""

import ast
import operator
import sys
import tkinter as tk


# ---------------------------------------------------------------------------
# Core calculation engine (safe evaluation - no eval())
# ---------------------------------------------------------------------------

_OPERATORS = {
    ast.Add: operator.add,
    ast.Sub: operator.sub,
    ast.Mult: operator.mul,
    ast.Div: operator.truediv,
    ast.Mod: operator.mod,
    ast.USub: operator.neg,
    ast.UAdd: operator.pos,
}


def evaluate(expression):
    """Safely evaluate a math expression string and return the result.

    Supports + - * / % parentheses and unary +/-.
    Raises ValueError on invalid input, ZeroDivisionError on division by zero.
    """
    expression = expression.strip()
    if not expression:
        raise ValueError("Empty expression")

    def _eval(node):
        if isinstance(node, ast.Expression):
            return _eval(node.body)
        if isinstance(node, ast.Constant):
            if isinstance(node.value, (int, float)):
                return node.value
            raise ValueError("Only numbers are allowed")
        if isinstance(node, ast.BinOp):
            op_type = type(node.op)
            if op_type not in _OPERATORS:
                raise ValueError("Unsupported operator")
            return _OPERATORS[op_type](_eval(node.left), _eval(node.right))
        if isinstance(node, ast.UnaryOp):
            op_type = type(node.op)
            if op_type not in _OPERATORS:
                raise ValueError("Unsupported operator")
            return _OPERATORS[op_type](_eval(node.operand))
        raise ValueError("Invalid expression")

    tree = ast.parse(expression, mode="eval")
    result = _eval(tree)

    # Show whole numbers without a trailing ".0"
    if isinstance(result, float) and result.is_integer():
        return int(result)
    return result


def format_result(value):
    """Format a result for display."""
    if isinstance(value, float):
        return f"{value:.10g}"
    return str(value)



# ---------------------------------------------------------------------------
# GUI
# ---------------------------------------------------------------------------

class CalculatorApp(tk.Tk):
    """Tkinter GUI calculator."""

    BUTTON_STYLE = {
        "font": ("Segoe UI", 16),
        "bd": 0,
        "relief": tk.FLAT,
        "activebackground": "#4d4d4d",
        "activeforeground": "white",
        "cursor": "hand2",
    }

    COLOR_DIGIT = "#333333"
    COLOR_OP = "#ff9500"
    COLOR_UTIL = "#a5a5a5"

    def __init__(self):
        super().__init__()
        self.title("Calculator")
        self.resizable(False, False)
        self.configure(bg="#1c1c1c")

        self.expression = ""
        self._build_display()
        self._build_buttons()
        self._bind_keys()

    # ----- UI construction -------------------------------------------------

    def _build_display(self):
        self.display_var = tk.StringVar(value="0")
        display = tk.Entry(
            self,
            textvariable=self.display_var,
            font=("Segoe UI", 28),
            bg="#1c1c1c",
            fg="white",
            bd=0,
            justify="right",
            readonlybackground="#1c1c1c",
            state="readonly",
        )
        display.grid(row=0, column=0, columnspan=4, padx=12, pady=(20, 10), sticky="ew")

    def _make_button(self, text, row, col, bg, fg, command):
        btn = tk.Button(self, text=text, bg=bg, fg=fg, command=command,
                        **self.BUTTON_STYLE)
        btn.grid(row=row, column=col, padx=4, pady=4, ipadx=18, ipady=14,
                 sticky="nsew")
        return btn

    def _build_buttons(self):
        layout = [
            # (text, row, col, kind)
            ("C", 1, 0, "util"), ("⌫", 1, 1, "util"), ("(", 1, 2, "util"), (")", 1, 3, "util"),
            ("7", 2, 0, "digit"), ("8", 2, 1, "digit"), ("9", 2, 2, "digit"), ("÷", 2, 3, "op"),
            ("4", 3, 0, "digit"), ("5", 3, 1, "digit"), ("6", 3, 2, "digit"), ("×", 3, 3, "op"),
            ("1", 4, 0, "digit"), ("2", 4, 1, "digit"), ("3", 4, 2, "digit"), ("-", 4, 3, "op"),
            ("%", 5, 0, "digit"), ("0", 5, 1, "digit"), (".", 5, 2, "digit"), ("+", 5, 3, "op"),
        ]
        for text, row, col, kind in layout:
            bg = self.COLOR_UTIL if kind == "util" else (
                self.COLOR_OP if kind == "op" else self.COLOR_DIGIT)
            fg = "black" if kind == "util" else "white"
            self._make_button(text, row, col, bg, fg,
                              lambda t=text: self.on_button(t))

        equals = tk.Button(self, text="=", bg=self.COLOR_OP, fg="white",
                           command=self.calculate, **self.BUTTON_STYLE)
        equals.grid(row=6, column=0, columnspan=4, padx=4, pady=(4, 8), ipady=14,
                    sticky="nsew")

    def _bind_keys(self):
        for key in "0123456789.+-*/%()":
            self.bind(key, lambda e, k=key: self.append(k))
        self.bind("<Return>", lambda e: self.calculate())
        self.bind("=", lambda e: self.calculate())
        self.bind("<BackSpace>", lambda e: self.backspace())
        self.bind("<Escape>", lambda e: self.clear())

    # ----- Behaviour --------------------------------------------------------

    def on_button(self, char):
        mapping = {"÷": "/", "×": "*"}
        if char == "C":
            self.clear()
        elif char == "⌫":
            self.backspace()
        else:
            self.append(mapping.get(char, char))

    def append(self, char):
        self.expression += char
        self.display_var.set(self.expression)

    def clear(self):
        self.expression = ""
        self.display_var.set("0")

    def backspace(self):
        self.expression = self.expression[:-1]
        self.display_var.set(self.expression or "0")

    def calculate(self):
        if not self.expression:
            return
        try:
            result = evaluate(self.expression)
        except ZeroDivisionError:
            self.display_var.set("Error: ÷ by 0")
            self.expression = ""
            return
        except (ValueError, SyntaxError):
            self.display_var.set("Error")
            self.expression = ""
            return
        self.expression = format_result(result)
        self.display_var.set(self.expression)


# ---------------------------------------------------------------------------
# CLI fallback
# ---------------------------------------------------------------------------

def run_cli():
    print("Calculator (CLI mode). Type an expression and press Enter. 'q' to quit.")
    while True:
        try:
            line = input("> ").strip()
        except (EOFError, KeyboardInterrupt):
            print()
            break
        if line.lower() in {"q", "quit", "exit"}:
            break
        if not line:
            continue
        try:
            print(format_result(evaluate(line)))
        except ZeroDivisionError:
            print("Error: division by zero")
        except (ValueError, SyntaxError) as exc:
            print(f"Error: {exc}")


# ---------------------------------------------------------------------------
# Entry point
# ---------------------------------------------------------------------------

if __name__ == "__main__":
    if "--cli" in sys.argv:
        run_cli()
    else:
        CalculatorApp().mainloop()

