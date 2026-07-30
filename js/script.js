// ============================================
// Cline Demo App - Main Script
// Depends on window.AppHelpers (loaded from src/utils/helpers.js first)
// ============================================

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  var greetingEl = document.getElementById('greeting');
  var button = document.getElementById('greet-btn');
  var clickCount = 0;

  // Return the daypart ("morning", "afternoon" or "evening")
  // for the given date, based on the local hour.
  function getDaypart(date) {
    var hour = date.getHours();
    if (hour < 12) return 'morning';
    if (hour < 18) return 'afternoon';
    return 'evening';
  }

  // Build a time-aware greeting, reusing the AppHelpers utilities.
  function buildGreeting() {
    var daypart = window.AppHelpers.capitalize(getDaypart(new Date()));
    return (
      'Good ' + daypart + '! ' +
      window.AppHelpers.formatGreeting('friend')
    );
  }

  function renderGreeting(message) {
    greetingEl.textContent = message;
  }

  // Initial greeting using the nested utility file
  renderGreeting(buildGreeting());

  // Update the greeting each time the button is clicked
  button.addEventListener('click', function () {
    clickCount += 1;
    var times = clickCount === 1 ? 'time' : 'times';
    var message =
      buildGreeting() +
      ' You clicked ' + clickCount + ' ' + times + '!';

    // Celebrate every 5th click with a milestone message
    if (clickCount % 5 === 0) {
      message += ' Milestone reached - keep going!';
    }

    renderGreeting(message);
    console.log('[demo] button clicked:', clickCount);
  });
});
