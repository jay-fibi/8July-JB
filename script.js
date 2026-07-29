// script.js - Basic JavaScript file with sample functionality

// Greeting function
function greetUser(name) {
    return `Hello, ${name}! Welcome to our website.`;
}

// Simple calculator functions
const calculator = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => b !== 0 ? a / b : 'Cannot divide by zero'
};

// Counter functionality
const counter = {
    value: 0,
    increment: function() {
        this.value++;
        this.updateDisplay();
    },
    decrement: function() {
        this.value--;
        this.updateDisplay();
    },
    reset: function() {
        this.value = 0;
        this.updateDisplay();
    },
    updateDisplay: function() {
        const counterDisplay = document.getElementById('counterValue');
        if (counterDisplay) {
            counterDisplay.textContent = this.value;
            // Add color based on value
            if (this.value > 0) {
                counterDisplay.className = 'counter-value positive';
            } else if (this.value < 0) {
                counterDisplay.className = 'counter-value negative';
            } else {
                counterDisplay.className = 'counter-value';
            }
        }
    }
};

// DOM manipulation when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded successfully!');
    
    // Example: Add click event to a button
    const button = document.getElementById('myButton');
    if (button) {
        button.addEventListener('click', function() {
            alert(greetUser('User'));
        });
    }
    
    // Display current date
    const dateElement = document.getElementById('currentDate');
    if (dateElement) {
        const today = new Date();
        dateElement.textContent = today.toLocaleDateString();
    }
    
    // Initialize counter
    counter.updateDisplay();
    
    // Counter button event listeners
    const incrementBtn = document.getElementById('incrementBtn');
    const decrementBtn = document.getElementById('decrementBtn');
    const resetBtn = document.getElementById('resetBtn');
    
    if (incrementBtn) {
        incrementBtn.addEventListener('click', () => counter.increment());
    }
    
    if (decrementBtn) {
        decrementBtn.addEventListener('click', () => counter.decrement());
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', () => counter.reset());
    }
});

// Export functions for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { greetUser, calculator, counter };
}
