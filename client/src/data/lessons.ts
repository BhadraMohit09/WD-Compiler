import { Lesson } from '../types';

export const LESSONS: Lesson[] = [
  {
    id: 'html-fundamentals',
    category: 'HTML',
    title: 'HTML Fundamentals',
    summary: 'Structure web pages using semantic headings, paragraphs, links, and lists.',
    explanation: [
      'HTML (HyperText Markup Language) defines the structure and meaning of web content.',
      'Elements are written with opening and closing tags such as <h1>Title</h1> and <p>Text</p>.',
      'Use semantic tags like <header>, <main>, and <footer> so browsers and screen readers understand your page.',
    ],
    syntaxExample: {
      language: 'html',
      code: `<main>\n  <h1>Welcome</h1>\n  <p>This is a paragraph.</p>\n  <a href="https://example.com">Learn more</a>\n</main>`,
    },
    demo: {
      html: `<main class="page">\n  <h1>Web Development Class</h1>\n  <p>HTML gives every web page its structure.</p>\n  <ul>\n    <li>Headings (&lt;h1&gt; - &lt;h6&gt;)</li>\n    <li>Paragraphs (&lt;p&gt;)</li>\n    <li>Links (&lt;a&gt;) and Lists (&lt;ul&gt;)</li>\n  </ul>\n</main>`,
      css: `body { font-family: system-ui, sans-serif; padding: 24px; color: #0f172a; }\nh1 { color: #1d4ed8; margin-bottom: 8px; }\np { margin-bottom: 12px; color: #475569; }\nul { padding-left: 20px; line-height: 1.8; }`,
      js: '',
    },
    expectedOutput: 'A heading in blue, a short description, and a bulleted list of core HTML elements.',
    exercise: 'Add a second <h2> heading called "My Goals" and a numbered <ol> list with 3 things you want to build.',
  },
  {
    id: 'html-forms-tables',
    category: 'HTML',
    title: 'HTML Forms and Tables',
    summary: 'Collect user input with forms and display structured data with tables.',
    explanation: [
      'Forms use <form>, <label>, <input>, and <button> to collect data from users.',
      'Always pair <label for="..."> with an input id for accessibility.',
      'Tables use <table>, <thead>, <tbody>, <tr> (row), <th> (header), and <td> (cell).',
    ],
    syntaxExample: {
      language: 'html',
      code: `<form>\n  <label for="name">Name</label>\n  <input id="name" type="text" placeholder="Enter name" />\n  <button type="submit">Submit</button>\n</form>`,
    },
    demo: {
      html: `<section class="wrap">\n  <h2>Student Registration</h2>\n  <form id="reg-form">\n    <label for="student">Student Name</label>\n    <input id="student" type="text" placeholder="e.g. Aisha" required />\n    <button type="submit">Add Student</button>\n  </form>\n  <table>\n    <thead>\n      <tr><th>Name</th><th>Status</th></tr>\n    </thead>\n    <tbody id="rows">\n      <tr><td>Rahul</td><td>Enrolled</td></tr>\n    </tbody>\n  </table>\n</section>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; }\nform { display: flex; gap: 8px; margin: 12px 0 20px; flex-wrap: wrap; }\ninput { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\nbutton { padding: 8px 14px; background: #2563eb; color: white; border: none; border-radius: 6px; cursor: pointer; }\ntable { width: 100%; border-collapse: collapse; }\nth, td { border: 1px solid #e2e8f0; padding: 8px 12px; text-align: left; }\nth { background: #f8fafc; }`,
      js: `const form = document.getElementById('reg-form');\nconst input = document.getElementById('student');\nconst rows = document.getElementById('rows');\nform.addEventListener('submit', (e) => {\n  e.preventDefault();\n  const tr = document.createElement('tr');\n  tr.innerHTML = \`<td>\${input.value}</td><td>Enrolled</td>\`;\n  rows.appendChild(tr);\n  input.value = '';\n});`,
    },
    expectedOutput: 'A registration form that appends new student rows into the table below when submitted.',
    exercise: 'Add an email <input type="email"> field to the form and display it in a third table column.',
  },
  {
    id: 'css-fundamentals',
    category: 'CSS',
    title: 'CSS Fundamentals',
    summary: 'Style HTML elements using rulesets made of selectors, properties, and values.',
    explanation: [
      'CSS (Cascading Style Sheets) controls the visual presentation of HTML.',
      'A CSS rule consists of a selector and a declaration block: selector { property: value; }.',
      'The cascade determines which rule wins when multiple rules target the same element.',
    ],
    syntaxExample: {
      language: 'css',
      code: `h1 {\n  color: #2563eb;\n  font-size: 28px;\n}`,
    },
    demo: {
      html: `<div class="banner">\n  <h1>Styled with CSS</h1>\n  <p>CSS separates presentation from HTML structure.</p>\n</div>`,
      css: `.banner {\n  background: #eff6ff;\n  border-left: 4px solid #2563eb;\n  padding: 20px;\n  border-radius: 8px;\n  font-family: system-ui, sans-serif;\n}\nh1 { color: #1e3a8a; margin-bottom: 6px; }\np { color: #334155; }`,
      js: '',
    },
    expectedOutput: 'A clean callout banner with a blue left border, light blue background, and dark blue heading.',
    exercise: 'Change the border-left color to #16a34a and background to #f0fdf4.',
  },
  {
    id: 'css-selectors',
    category: 'CSS',
    title: 'CSS Selectors',
    summary: 'Target elements precisely using tag, class, ID, and pseudo-class selectors.',
    explanation: [
      'Element selectors (p) target all matching tags.',
      'Class selectors (.highlight) target any element with class="highlight" and are reusable.',
      'ID selectors (#main-title) target a single unique element. Pseudo-classes like :hover style interactive states.',
    ],
    syntaxExample: {
      language: 'css',
      code: `.btn { background: #2563eb; color: white; }\n.btn:hover { background: #1d4ed8; }`,
    },
    demo: {
      html: `<h2 id="title">CSS Selectors Demo</h2>\n<p>Normal paragraph.</p>\n<p class="highlight">Highlighted paragraph using a class.</p>\n<button class="btn">Hover Over Me</button>`,
      css: `body { font-family: system-ui, sans-serif; padding: 24px; }\n#title { color: #0f172a; margin-bottom: 12px; }\np { margin-bottom: 10px; color: #475569; }\n.highlight { background: #fef08a; padding: 6px 10px; border-radius: 4px; color: #713f12; }\n.btn { padding: 10px 18px; background: #2563eb; color: white; border: none; border-radius: 6px; cursor: pointer; }\n.btn:hover { background: #1e40af; }`,
      js: '',
    },
    expectedOutput: 'A highlighted yellow paragraph and a button that darkens when hovered.',
    exercise: 'Create a .danger class with a red background and apply it to a second button.',
  },
  {
    id: 'css-colors-typography',
    category: 'CSS',
    title: 'Colors, Backgrounds & Typography',
    summary: 'Control readability with font families, sizes, line-height, and accessible contrast.',
    explanation: [
      'Use hex (#2563eb), rgb(), or hsl() values for colors.',
      'Good typography relies on readable font-size (16px+ for body), line-height (1.5-1.7), and strong text contrast.',
    ],
    syntaxExample: {
      language: 'css',
      code: `body {\n  font-family: system-ui, sans-serif;\n  font-size: 16px;\n  line-height: 1.6;\n  color: #0f172a;\n}`,
    },
    demo: {
      html: `<article class="post">\n  <span class="tag">TYPOGRAPHY</span>\n  <h1>Readable Web Design</h1>\n  <p>Clear hierarchy and generous line-height make content effortless to read on both phones and projectors.</p>\n</article>`,
      css: `body { background: #f8fafc; padding: 24px; font-family: system-ui, sans-serif; }\n.post { background: white; padding: 28px; border-radius: 10px; max-width: 520px; border: 1px solid #e2e8f0; }\n.tag { font-size: 11px; font-weight: 700; letter-spacing: 0.08em; color: #2563eb; }\nh1 { font-size: 28px; line-height: 1.25; margin: 8px 0 12px; color: #0f172a; }\np { font-size: 16px; line-height: 1.65; color: #475569; }`,
      js: '',
    },
    expectedOutput: 'An article card with clear typographic hierarchy and comfortable line spacing.',
    exercise: 'Change the article background to #0f172a and update text colors so contrast remains high.',
  },
  {
    id: 'css-box-model',
    category: 'CSS',
    title: 'CSS Box Model',
    summary: 'Understand content, padding, border, and margin around every HTML element.',
    explanation: [
      'Every element is a rectangular box made of: Content, Padding (inner space), Border, and Margin (outer space).',
      'Always set box-sizing: border-box so padding and borders are included inside the declared width.',
    ],
    syntaxExample: {
      language: 'css',
      code: `.box {\n  box-sizing: border-box;\n  width: 240px;\n  padding: 20px;\n  border: 2px solid #2563eb;\n  margin: 16px;\n}`,
    },
    demo: {
      html: `<div class="box">I am a Box Model element with 24px padding, 3px border, and 20px margin.</div>`,
      css: `* { box-sizing: border-box; }\nbody { font-family: system-ui, sans-serif; background: #f1f5f9; }\n.box {\n  width: 280px;\n  padding: 24px;\n  border: 3px solid #2563eb;\n  margin: 20px;\n  background: #ffffff;\n  border-radius: 8px;\n}`,
      js: '',
    },
    expectedOutput: 'A 280px wide card with visible blue border, inner padding, and outer margin.',
    exercise: 'Increase padding to 40px and observe how box-sizing: border-box keeps the total width at 280px.',
  },
  {
    id: 'css-flexbox-grid',
    category: 'CSS',
    title: 'Flexbox and Grid',
    summary: 'Build responsive 1D and 2D layouts cleanly without hacks.',
    explanation: [
      'Flexbox (display: flex) excels at 1-dimensional rows or columns (navbars, button groups, centering).',
      'CSS Grid (display: grid) excels at 2-dimensional layouts with rows and columns.',
    ],
    syntaxExample: {
      language: 'css',
      code: `.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\n  gap: 12px;\n}`,
    },
    demo: {
      html: `<div class="grid">\n  <div class="item">Card 1</div>\n  <div class="item">Card 2</div>\n  <div class="item">Card 3</div>\n</div>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; }\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));\n  gap: 12px;\n}\n.item {\n  background: #2563eb;\n  color: white;\n  padding: 24px;\n  border-radius: 8px;\n  text-align: center;\n  font-weight: 600;\n}`,
      js: '',
    },
    expectedOutput: 'Three responsive cards that automatically wrap on narrow mobile screens.',
    exercise: 'Add a 4th card and switch the preview to Mobile width to watch it wrap.',
  },
  {
    id: 'js-fundamentals',
    category: 'JavaScript',
    title: 'JavaScript Fundamentals',
    summary: 'Write statements, use console.log(), and run scripts in the browser.',
    explanation: [
      'JavaScript adds logic and interactivity to web pages.',
      'Use console.log() to inspect values and debug your code.',
    ],
    syntaxExample: {
      language: 'js',
      code: `console.log('Hello, JavaScript!');`,
    },
    demo: {
      html: `<h2 id="greeting">Check the Console</h2>`,
      css: `body { font-family: system-ui, sans-serif; padding: 24px; }`,
      js: `const message = 'JavaScript is running!';\nconsole.log(message);\ndocument.getElementById('greeting').textContent = message;`,
    },
    expectedOutput: 'The heading updates to "JavaScript is running!" and logs the same message to Console.',
    exercise: 'Log your name and favorite programming topic using console.log().',
  },
  {
    id: 'js-variables-types',
    category: 'JavaScript',
    title: 'Variables and Data Types',
    summary: 'Store data with const and let using strings, numbers, booleans, and arrays.',
    explanation: [
      'Use const for values that should not be reassigned, and let for values that change.',
      'Core data types include String, Number, Boolean, Array, and Object.',
    ],
    syntaxExample: {
      language: 'js',
      code: `const course = 'Web Dev';\nlet score = 95;\nconst passed = true;`,
    },
    demo: {
      html: `<pre id="output"></pre>`,
      css: `body { font-family: system-ui, sans-serif; padding: 24px; }\npre { background: #f1f5f9; padding: 16px; border-radius: 8px; }`,
      js: `const student = 'Maya';\nlet points = 10;\npoints += 5;\nconst skills = ['HTML', 'CSS', 'JS'];\n\ndocument.getElementById('output').textContent =\n  \`Student: \${student}\\nPoints: \${points}\\nSkills: \${skills.join(', ')}\`;`,
    },
    expectedOutput: 'Displays Maya, 15 points, and the skills list inside a formatted block.',
    exercise: 'Add a boolean variable isEnrolled = true and include it in the output.',
  },
  {
    id: 'js-conditions-loops',
    category: 'JavaScript',
    title: 'Conditions and Loops',
    summary: 'Make decisions with if/else and repeat tasks with for loops.',
    explanation: [
      'if / else statements run different code depending on a condition.',
      'Loops (for, while) repeat a block of code multiple times.',
    ],
    syntaxExample: {
      language: 'js',
      code: `for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}`,
    },
    demo: {
      html: `<ul id="list"></ul>`,
      css: `body { font-family: system-ui, sans-serif; padding: 24px; }\nli { margin-bottom: 6px; }`,
      js: `const list = document.getElementById('list');\nfor (let i = 1; i <= 5; i++) {\n  const li = document.createElement('li');\n  li.textContent = i % 2 === 0 ? \`\${i} is Even\` : \`\${i} is Odd\`;\n  list.appendChild(li);\n}`,
    },
    expectedOutput: 'A list of numbers 1 through 5 labeled as Odd or Even.',
    exercise: 'Change the loop to run from 1 to 10.',
  },
  {
    id: 'js-functions',
    category: 'JavaScript',
    title: 'Functions',
    summary: 'Group reusable logic into named functions with parameters and return values.',
    explanation: [
      'Functions let you write a block of code once and call it whenever needed.',
      'Parameters accept inputs, and return sends back a result.',
    ],
    syntaxExample: {
      language: 'js',
      code: `function add(a, b) {\n  return a + b;\n}`,
    },
    demo: {
      html: `<p id="result"></p>`,
      css: `body { font-family: system-ui, sans-serif; padding: 24px; font-size: 18px; }`,
      js: `function greet(name) {\n  return \`Welcome to class, \${name}!\`;\n}\n\ndocument.getElementById('result').textContent = greet('Students');`,
    },
    expectedOutput: 'Displays "Welcome to class, Students!" on the page.',
    exercise: 'Write a function square(n) that returns n * n and log square(6) to the console.',
  },
  {
    id: 'js-dom',
    category: 'JavaScript',
    title: 'DOM Manipulation',
    summary: 'Select and update HTML elements dynamically using JavaScript.',
    explanation: [
      'The DOM (Document Object Model) represents your HTML as a tree of objects.',
      'Use document.querySelector() to find elements and .textContent or .style to update them.',
    ],
    syntaxExample: {
      language: 'js',
      code: `const box = document.querySelector('.box');\nbox.textContent = 'Updated!';`,
    },
    demo: {
      html: `<div class="box">Original Text</div>`,
      css: `body { font-family: system-ui, sans-serif; padding: 24px; }\n.box { padding: 20px; border-radius: 8px; background: #e2e8f0; }`,
      js: `const box = document.querySelector('.box');\nbox.textContent = 'Updated by JavaScript!';\nbox.style.background = '#dbeafe';\nbox.style.color = '#1e40af';`,
    },
    expectedOutput: 'The box text changes and its background turns light blue.',
    exercise: 'Use box.style.fontWeight = "bold" to make the text bold.',
  },
  {
    id: 'js-events',
    category: 'JavaScript',
    title: 'Events',
    summary: 'Respond to user clicks, typing, and form submissions with addEventListener.',
    explanation: [
      'Events notify your code when the user interacts with the page (click, input, submit).',
      'Attach handlers using element.addEventListener("click", () => { ... }).',
    ],
    syntaxExample: {
      language: 'js',
      code: `btn.addEventListener('click', () => {\n  console.log('Clicked!');\n});`,
    },
    demo: {
      html: `<button id="toggle">Toggle Theme</button>\n<p id="status">Current: Light</p>`,
      css: `body { font-family: system-ui, sans-serif; padding: 24px; transition: background 0.2s; }\nbutton { padding: 10px 16px; border-radius: 6px; border: none; background: #2563eb; color: white; cursor: pointer; margin-bottom: 12px; }`,
      js: `let dark = false;\nconst btn = document.getElementById('toggle');\nconst status = document.getElementById('status');\n\nbtn.addEventListener('click', () => {\n  dark = !dark;\n  document.body.style.background = dark ? '#0f172a' : '#ffffff';\n  document.body.style.color = dark ? '#f8fafc' : '#0f172a';\n  status.textContent = dark ? 'Current: Dark' : 'Current: Light';\n});`,
    },
    expectedOutput: 'Clicking the button toggles the preview between Light and Dark mode.',
    exercise: 'Add a second button that resets the theme back to Light.',
  },
];
