/**
 * GradeResults Loader Script
 * --------------------------
 * This script is the entry point for the GradeResults.com-CustomCli extension.
 * It injects files from the /js/ and /css/ folders into the page.
 */

(function() {
  // --- CONFIGURATION: Add your file names here ---
  const scriptsToInject = [
    'sample.js' // Example: js/sample.js
  ];

  const stylesToInject = [
    'custom.css' // Example: css/custom.css
  ];
  // ----------------------------------------------

  /**
   * Injects a CSS file into the document head.
   */
  function injectStyle(fileName) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.type = 'text/css';
    link.href = chrome.runtime.getURL(`css/${fileName}`);
    (document.head || document.documentElement).appendChild(link);
    console.log(`[GradeResults-CLI] Injected CSS: ${fileName}`);
  }

  /**
   * Injects a JS file as a script tag into the document head.
   * This allows the script to run in the "Main World" (accessing the page's JS).
   */
  function injectScript(fileName) {
    const script = document.createElement('script');
    script.src = chrome.runtime.getURL(`js/${fileName}`);
    script.onload = function() {
      this.remove(); // Clean up the tag after execution
    };
    (document.head || document.documentElement).appendChild(script);
    console.log(`[GradeResults-CLI] Injected JS: ${fileName}`);
  }

  // Inject all styles
  stylesToInject.forEach(injectStyle);

  // Inject all scripts
  scriptsToInject.forEach(injectScript);

  console.log('[GradeResults-CLI] Loader initialization complete.');
})();
