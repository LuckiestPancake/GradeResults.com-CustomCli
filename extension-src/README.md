# GradeResults Custom CLI Extension

This extension allows you to inject custom JavaScript and CSS into `graderesults.com` and all its subdomains.

## Directory Structure

- `manifest.json`: Extension configuration.
- `scripts/loader.js`: The main orchestrator that injects your files.
- `js/`: Folder for your custom JavaScript files.
- `css/`: Folder for your custom CSS files.

## How to use

1. Open Chrome and go to `chrome://extensions/`.
2. Enable **Developer mode** (top right toggle).
3. Click **Load unpacked**.
4. Select the `extension-src` folder.

## How to add more scripts/styles

1. Place your new `.js` files in the `js/` folder.
2. Place your new `.css` files in the `css/` folder.
3. Open `scripts/loader.js`.
4. Add the filenames to the `scriptsToInject` or `stylesToInject` arrays:

```javascript
  const scriptsToInject = [
    'sample.js',
    'my-new-script.js' // Add your file here
  ];

  const stylesToInject = [
    'custom.css',
    'another-style.css' // Add your file here
  ];
```

5. Go back to `chrome://extensions/` and click the **Reload** (circular arrow) icon on the extension card.
6. Refresh the GradeResults page.

## Notes

- **Main World Injection**: Scripts in the `js/` folder are injected directly into the page's DOM context. This means they can access global variables (like `window.jQuery` if the site uses it).
- **CSS Specificity**: Use `!important` in your CSS files if your styles are being overridden by the site's default styles.
