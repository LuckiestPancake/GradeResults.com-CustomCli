/**
 * Sample JS for GradeResults.com
 * --------------------------------
 * This script runs in the "Main World" of the page.
 */

(function() {
  console.log("[GradeResults-CLI] sample.js injected and running.");

  /**
   * Example: Add a custom listener or modify existing UI.
   */
  window.addEventListener('load', () => {
    // Modify any site elements after they have loaded
    const headers = document.querySelectorAll('h1, h2, h3');
    headers.forEach(header => {
      // header.style.color = '#333';
      console.log(`[GradeResults-CLI] Found header: ${header.innerText}`);
    });
  });

  // Export a custom function to the window for easy access from console
  window.GR_CLI = {
    toggleTheme: function() {
      document.body.classList.toggle('dark-theme-cli');
      console.log("[GradeResults-CLI] Dark theme toggled.");
    }
  };

  console.log("[GradeResults-CLI] Extension initialization complete.");
})();
