// ============================================
// Cline Demo App - Main Script
// Depends on window.AppHelpers (loaded from src/utils/helpers.js first)
// ============================================

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  var greetingEl = document.getElementById('greeting');
  var button = document.getElementById('greet-btn');
  var clickCount = 0;

  function renderGreeting(message) {
    greetingEl.textContent = message;
  }

  // Initial greeting using the nested utility file
  renderGreeting(window.AppHelpers.formatGreeting('friend'));

  // Update the greeting each time the button is clicked
  button.addEventListener('click', function () {
    clickCount += 1;
    var times = clickCount === 1 ? 'time' : 'times';
    var message =
      window.AppHelpers.formatGreeting('friend') +
      ' You clicked ' + clickCount + ' ' + times + '!';
    renderGreeting(message);
    console.log('[demo] button clicked:', clickCount);
  });
});
