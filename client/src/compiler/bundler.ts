export const CONSOLE_BRIDGE_SCRIPT = `
(function() {
  const serialize = (arg) => {
    try {
      if (typeof arg === 'undefined') return 'undefined';
      if (arg === null) return 'null';
      if (arg instanceof Error) return (arg.stack || arg.message || String(arg));
      if (typeof arg === 'object') return JSON.stringify(arg, null, 2);
      return String(arg);
    } catch (e) {
      return String(arg);
    }
  };

  const notifyParent = (type, args) => {
    try {
      window.parent.postMessage({
        source: 'wd-compiler-runtime',
        type: type,
        text: args.map(serialize).join(' ')
      }, '*');
    } catch(e) {}
  };

  ['log', 'info', 'warn', 'error'].forEach((level) => {
    const original = console[level];
    console[level] = function(...args) {
      notifyParent(level, args);
      if (original) original.apply(console, args);
    };
  });

  window.addEventListener('error', function(event) {
    notifyParent('error', [event.message || 'Script error']);
  });

  window.addEventListener('unhandledrejection', function(event) {
    notifyParent('error', ['Unhandled Promise Rejection: ' + serialize(event.reason)]);
  });
})();
`;

export function bundleProjectHtml(html: string, css: string, js: string): string {
  const safeJs = js.replace(/<\/script>/gi, '<\\/script>');
  const safeCss = css.replace(/<\/style>/gi, '<\\/style>');

  // Strip external placeholder references to style.css / script.js so the sandboxed iframe doesn't 404
  const cleanedHtml = html
    .replace(/<link[^>]*href=["']style\.css["'][^>]*>/gi, '')
    .replace(/<script[^>]*src=["']script\.js["'][^>]*><\/script>/gi, '');

  const hasFullDoc = /<html[\s>]/i.test(cleanedHtml);

  if (hasFullDoc) {
    let doc = cleanedHtml;
    const headInjection = `<script>${CONSOLE_BRIDGE_SCRIPT}<\/script>\n<style>\n${safeCss}\n</style>`;
    if (/<\/head>/i.test(doc)) {
      doc = doc.replace(/<\/head>/i, `${headInjection}\n</head>`);
    } else {
      doc = headInjection + doc;
    }

    const bodyInjection = `<script>\ntry {\n${safeJs}\n} catch (err) {\n  console.error(err);\n}\n<\/script>`;
    if (/<\/body>/i.test(doc)) {
      doc = doc.replace(/<\/body>/i, `${bodyInjection}\n</body>`);
    } else {
      doc = doc + bodyInjection;
    }
    return doc;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Preview</title>
  <script>${CONSOLE_BRIDGE_SCRIPT}<\/script>
  <style>
    ${safeCss}
  </style>
</head>
<body>
  ${cleanedHtml}
  <script>
    try {
      ${safeJs}
    } catch (err) {
      console.error(err);
    }
  <\/script>
</body>
</html>`;
}
