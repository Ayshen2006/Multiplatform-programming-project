// Bütün mövzular və suallar burada saxlanılır.
// "answer" düzgün cavabın options massivindəki indeksidir (0-dan başlayır).

const subjects = [
  {
    id: 'html',
    title: 'HTML',
    color: '#FFF1E9',
    questions: [
      {
        question: 'What does HTML stand for?',
        options: [
          'HyperText Markup Language',
          'HighText Machine Language',
          'Hyperlinks and Text Markup Language',
          'Home Tool Markup Language',
        ],
        answer: 0,
      },
      {
        question: 'Which tag is used for the largest heading?',
        options: ['<heading>', '<h6>', '<h1>', '<head>'],
        answer: 2,
      },
      {
        question: 'Which attribute gives an image a text description for screen readers?',
        options: ['title', 'alt', 'src', 'name'],
        answer: 1,
      },
      {
        question: 'Which tag inserts a single line break?',
        options: ['<lb>', '<break>', '<br>', '<hr>'],
        answer: 2,
      },
      {
        question: 'Which semantic element is meant for a group of navigation links?',
        options: ['<nav>', '<menu-list>', '<section>', '<aside>'],
        answer: 0,
      },
      {
        question: 'How do you make a link open in a new tab?',
        options: ['href="_new"', 'target="_blank"', 'rel="new"', 'open="tab"'],
        answer: 1,
      },
      {
        question: 'Which tag creates an unordered (bulleted) list?',
        options: ['<ol>', '<li>', '<list>', '<ul>'],
        answer: 3,
      },
      {
        question: 'Which declaration tells the browser the page is HTML5?',
        options: [
          '<!DOCTYPE html>',
          '<html version="5">',
          '<!HTML5>',
          '<meta html="5">',
        ],
        answer: 0,
      },
      {
        question: 'Which input type gives a field that expects an email address?',
        options: ['type="text"', 'type="mail"', 'type="email"', 'type="at"'],
        answer: 2,
      },
      {
        question: 'Which element holds metadata that is not shown on the page itself?',
        options: ['<body>', '<head>', '<footer>', '<main>'],
        answer: 1,
      },
    ],
  },
  {
    id: 'css',
    title: 'CSS',
    color: '#E0FDEF',
    questions: [
      {
        question: 'What does CSS stand for?',
        options: [
          'Computer Style Sheets',
          'Creative Style System',
          'Cascading Style Sheets',
          'Colorful Style Sheets',
        ],
        answer: 2,
      },
      {
        question: 'Which property changes the color of text?',
        options: ['font-color', 'text-color', 'color', 'fill'],
        answer: 2,
      },
      {
        question: 'Which selector targets the element with id="main"?',
        options: ['.main', '#main', '*main', 'main()'],
        answer: 1,
      },
      {
        question: 'What is the default value of the position property?',
        options: ['relative', 'absolute', 'static', 'fixed'],
        answer: 2,
      },
      {
        question: 'Which declaration turns an element into a flex container?',
        options: ['display: flex', 'flex: container', 'position: flex', 'layout: flex'],
        answer: 0,
      },
      {
        question: 'Which property controls the space outside an element\'s border?',
        options: ['padding', 'margin', 'gap', 'spacing'],
        answer: 1,
      },
      {
        question: 'Which selector targets all elements with class="box"?',
        options: ['#box', 'box', '.box', '$box'],
        answer: 2,
      },
      {
        question: 'What does z-index control?',
        options: [
          'The zoom level of an element',
          'The stacking order of overlapping elements',
          'The width of an element',
          'The animation speed',
        ],
        answer: 1,
      },
      {
        question: 'Which unit is relative to the font size of the root element?',
        options: ['em', 'px', '%', 'rem'],
        answer: 3,
      },
      {
        question: 'Which pseudo-class matches an element while the mouse is over it?',
        options: [':active', ':hover', ':focus', ':over'],
        answer: 1,
      },
    ],
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    color: '#EBF0FF',
    questions: [
      {
        question: 'Which keyword declares a block-scoped variable that can be reassigned?',
        options: ['var', 'const', 'let', 'static'],
        answer: 2,
      },
      {
        question: 'What does typeof null return?',
        options: ['"null"', '"undefined"', '"object"', '"number"'],
        answer: 2,
      },
      {
        question: 'Which array method adds an item to the end of the array?',
        options: ['push()', 'pop()', 'shift()', 'unshift()'],
        answer: 0,
      },
      {
        question: 'What does the === operator do?',
        options: [
          'Assigns a value',
          'Compares only the value',
          'Compares both value and type',
          'Checks if two objects are the same size',
        ],
        answer: 2,
      },
      {
        question: 'Which method turns a JSON string into a JavaScript object?',
        options: ['JSON.stringify()', 'JSON.parse()', 'JSON.object()', 'JSON.convert()'],
        answer: 1,
      },
      {
        question: 'What does Array.prototype.map() return?',
        options: [
          'The first matching item',
          'A boolean',
          'The same array, modified',
          'A new array with the results of the callback',
        ],
        answer: 3,
      },
      {
        question: 'Which of these is NOT a primitive type?',
        options: ['String', 'Boolean', 'Array', 'Number'],
        answer: 2,
      },
      {
        question: 'Which one is a valid arrow function?',
        options: [
          'const add = (a, b) => a + b',
          'const add = (a, b) -> a + b',
          'const add => (a, b) { a + b }',
          'function => add(a, b)',
        ],
        answer: 0,
      },
      {
        question: 'What does addEventListener() do?',
        options: [
          'Creates a new HTML element',
          'Attaches a function that runs when an event happens',
          'Removes an element from the page',
          'Sends a request to the server',
        ],
        answer: 1,
      },
      {
        question: 'What is the result of "5" + 2 in JavaScript?',
        options: ['7', '"52"', 'NaN', 'Error'],
        answer: 1,
      },
    ],
  },
  {
    id: 'accessibility',
    title: 'Accessibility',
    color: '#F6E7FF',
    questions: [
      {
        question: 'What does ARIA stand for?',
        options: [
          'Accessible Rich Internet Applications',
          'Automated Reader Interface API',
          'Advanced Responsive Interface Attributes',
          'Accessible Resource Index Assistant',
        ],
        answer: 0,
      },
      {
        question: 'Which attribute describes an image for people using screen readers?',
        options: ['alt', 'title', 'aria-image', 'caption'],
        answer: 0,
      },
      {
        question: 'What is the minimum contrast ratio WCAG AA asks for normal-sized text?',
        options: ['2:1', '3:1', '4.5:1', '7:1'],
        answer: 2,
      },
      {
        question: 'Which element should you use for something that performs an action when clicked?',
        options: ['<div onclick>', '<span>', '<button>', '<p>'],
        answer: 2,
      },
      {
        question: 'What does aria-label do?',
        options: [
          'Changes how the element looks',
          'Gives the element an accessible name',
          'Makes the element focusable',
          'Hides the element from everyone',
        ],
        answer: 1,
      },
      {
        question: 'Which keys normally activate a focused button?',
        options: ['Tab and Shift', 'Escape', 'Enter and Space', 'Arrow keys'],
        answer: 2,
      },
      {
        question: 'What is a "skip link" for?',
        options: [
          'Skipping animations on the page',
          'Letting keyboard users jump straight to the main content',
          'Going back to the previous page',
          'Skipping the page\'s login',
        ],
        answer: 1,
      },
      {
        question: 'Why is semantic HTML good for accessibility?',
        options: [
          'It makes the page load faster',
          'It removes the need for CSS',
          'It gives structure and meaning to assistive technologies',
          'It blocks search engines',
        ],
        answer: 2,
      },
      {
        question: 'How do you connect a <label> to its input?',
        options: [
          'The label\'s "for" matches the input\'s "id"',
          'Put them in the same <div>',
          'Give both the same class',
          'The label must come after the input',
        ],
        answer: 0,
      },
      {
        question: 'What does tabindex="-1" do?',
        options: [
          'Puts the element first in the tab order',
          'Disables the element',
          'Can be focused with JavaScript but is skipped when tabbing',
          'Hides the element from screen readers',
        ],
        answer: 2,
      },
    ],
  },
]

export default subjects
