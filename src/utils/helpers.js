// ============================================
// Utility helpers (nested file: src/utils/helpers.js)
// Exposes a global `AppHelpers` object so plain <script> tags
// can use it without a module bundler (works when opening
// index.html directly from the filesystem).
// ============================================

(function (global) {
  'use strict';

  /**
   * Build a friendly greeting message.
   * @param {string} name - Who to greet.
   * @returns {string} The formatted greeting.
   */
  function formatGreeting(name) {
    var safeName = name || 'there';
    return 'Hello, ' + safeName + '! Welcome to the Cline demo.';
  }

  /**
   * Capitalize the first letter of a string.
   * @param {string} text
   * @returns {string}
   */
  function capitalize(text) {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  global.AppHelpers = {
    formatGreeting: formatGreeting,
    capitalize: capitalize
  };
})(window);
