RS.chapter("mobile", "user-interface", {
  lead: "How an Android screen is built and made to respond: layouts that arrange the screen, views that fill it, and listeners that turn a tap into an action.",

  youtube: "",

  course: [
    {
      title: "The user interface and Material Design",
      source: "Chapter 4, slide 2",
      html: `
<p>The <b>user interface (UI)</b> is the set of visual and interactive components an app shows, the way the user interacts with it and judges how usable it is. Android's UI follows Google's <b>Material Design</b> guidelines, a set of standards for clear, attractive interfaces that look and feel consistent across all Android devices.</p>
<p>A screen is built from two kinds of thing: <b>layouts</b>, which arrange the screen, and <b>views</b>, the individual elements inside them.</p>`
    },
    {
      title: "Layouts: arranging the screen",
      source: "Chapter 4, slides 3 to 8; exam Part 1 Q8",
      html: `
<p>A <b>layout</b> determines the visual structure of the UI, where the elements sit, that is, the app's appearance. Choosing the right one strongly affects the user experience. The main types:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Layout</th><th>Arranges views…</th><th>Use for</th></tr></thead><tbody>
<tr><td><b>LinearLayout</b></td><td>In a single row or column</td><td>Forms, lists, simple UIs</td></tr>
<tr><td><b>RelativeLayout</b></td><td>Relative to each other or to the parent</td><td>Complex layouts needing precise positioning</td></tr>
<tr><td><b>ConstraintLayout</b></td><td>Like Relative, but with more precise constraints</td><td>Complex UIs where elements are constrained to each other</td></tr>
<tr><td><b>TableLayout</b></td><td>In rows and columns, like an HTML table</td><td>Tabular data</td></tr>
<tr><td><b>GridLayout</b></td><td>In a grid of fixed rows and columns</td><td>Many items in a grid</td></tr>
<tr><td><b>FrameLayout</b></td><td>One child view at a time</td><td>A single view filling the screen</td></tr>
</tbody></table></div>
<p><b>ConstraintLayout</b> is an exam favourite. It lets you position views relative to one another with <b>horizontal and vertical constraints</b>, and it is more efficient (better performance) than RelativeLayout. Note: it does <b>not</b> adapt the interface automatically, you must define the constraints.</p>`
    },
    {
      title: "Views: the elements",
      source: "Chapter 4, slides 9 to 18",
      html: `
<p>A <b>view</b> (vue) is a single visual element. All views are instances of the <code>View</code> class or its subclasses, each with properties and methods for its look and behaviour. The common ones:</p>
<div class="scroll"><table class="stack"><thead><tr><th>View</th><th>What it is</th></tr></thead><tbody>
<tr><td><b>TextView</b></td><td>Shows non-editable text</td></tr>
<tr><td><b>EditText</b></td><td>Lets the user type text (<code>getText()</code>, <code>setText()</code>)</td></tr>
<tr><td><b>Button</b> / ImageButton</td><td>A clickable button that runs an action</td></tr>
<tr><td><b>ImageView</b></td><td>Displays an image resource</td></tr>
<tr><td><b>CheckBox</b></td><td>Select one <b>or more</b> options (<code>isChecked()</code>)</td></tr>
<tr><td><b>RadioButton</b> (in a <b>RadioGroup</b>)</td><td>Select exactly <b>one</b> option from a set</td></tr>
<tr><td><b>Spinner</b></td><td>A drop-down list of options</td></tr>
<tr><td><b>SeekBar</b></td><td>Pick a value by sliding along a track</td></tr>
<tr><td>RatingBar, ProgressBar, Switch, WebView</td><td>Stars; progress; on/off toggle; web content</td></tr>
</tbody></table></div>
<p>Useful attributes you set in XML <small>(eXtensible Markup Language: the text file with tags that describes the screen)</small>: on <b>EditText</b>, <code>android:hint</code> (a grey prompt) and <code>android:inputType</code> (text, password, number, date). On <b>TextView</b>, <code>android:textStyle</code> (normal/bold/italic), <code>android:textSize</code>, <code>android:textColor</code>.</p>
<p>A <b>Toast</b> shows a short message that appears briefly and disappears on its own: <code>Toast.makeText(this, "message", Toast.LENGTH_LONG).show();</code></p>`
    },
    {
      title: "Controlling the UI from code",
      source: "Chapter 4, slides 20 to 25",
      html: `
<p>To change the interface at runtime, your Java/Kotlin code gets a <b>reference</b> to a view by its id, then calls its methods. The reference comes from <b>findViewById</b> using the id you set in the layout:</p>
<pre><code>TextView t = findViewById(R.id.title);
t.setText("Hello");               // change the text
t.setVisibility(View.INVISIBLE);  // hide it</code></pre>
<p>To react to the user, you attach an <b>event listener</b>. The most common is the click listener:</p>
<pre><code>Button b = findViewById(R.id.ok);
b.setOnClickListener(v -> t.setText("Clicked"));</code></pre>
<p>The second video shows a tap travel from the button to your code and back to the screen. Android has a listener for almost every interaction:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Listener</th><th>Reacts to</th></tr></thead><tbody>
<tr><td><b>OnClickListener</b></td><td>A click on a view</td></tr>
<tr><td><b>OnLongClickListener</b></td><td>A long press</td></tr>
<tr><td><b>OnTouchListener</b></td><td>Touch events</td></tr>
<tr><td><b>OnCheckedChangeListener</b></td><td>A checkbox/switch changing state</td></tr>
<tr><td><b>OnItemSelectedListener</b></td><td>A choice in a spinner</td></tr>
<tr><td><b>TextWatcher</b></td><td>Changes in editable text</td></tr>
</tbody></table></div>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Layouts</h3><table><tbody>
<tr><td>Linear</td><td>one row or column</td></tr>
<tr><td>Relative / Constraint</td><td>relative positioning; Constraint is precise + efficient</td></tr>
<tr><td>Table / Grid</td><td>rows+columns / fixed grid</td></tr>
<tr><td>Frame</td><td>one child view at a time</td></tr>
<tr><td>Guided by</td><td>Material Design</td></tr></tbody></table></div>
<div><h3>Views</h3><table><tbody>
<tr><td>TextView / EditText</td><td>show text / type text</td></tr>
<tr><td>Button, ImageView</td><td>action / image</td></tr>
<tr><td>CheckBox / RadioButton</td><td>many options / one option</td></tr>
<tr><td>Spinner, SeekBar, Switch</td><td>dropdown, slider, toggle</td></tr>
<tr><td>Toast</td><td>short message, disappears itself</td></tr></tbody></table></div>
<div><h3>Control from code</h3><ul>
<li>findViewById(R.id.x) gets a view by its id.</li>
<li>setText(), setVisibility(View.INVISIBLE) change it.</li>
<li>setOnClickListener(...) reacts to a click.</li>
<li>Listeners: OnClick, OnLongClick, OnTouch, OnItemSelected, TextWatcher.</li></ul></div>
<div><h3>Exam points</h3><ul>
<li>ConstraintLayout: relative positioning, horizontal+vertical constraints, more efficient than RelativeLayout; not automatic without constraints.</li>
<li>CheckBox = one or more; RadioButton (RadioGroup) = exactly one.</li>
<li>A tap: view fires an event → listener runs → updates views.</li></ul></div>`,

  quiz: [
    { q: "Which design system guides Android's user interface?", points: 1,
      options: ["Bootstrap (Twitter)", "Material Design (Google)", "Cupertino (Apple)", "Fluent Design (Microsoft)"], answer: [1],
      why: "Android UI follows Google's Material Design guidelines for consistent, clear interfaces across devices." },
    { q: "What does a layout define?", points: 1,
      options: ["The rights that the app asks for, one by one", "The visual structure of the UI, where the elements are placed", "The order in which the activities are opened", "The way the data are saved on the phone"], answer: [1],
      why: "A layout determines the arrangement and appearance of the UI elements on the screen." },
    { q: "How does a LinearLayout arrange its views?", points: 1,
      options: ["In a single row or column", "In a grid of fixed size", "Overlapping, one at a time", "Each one relative to its neighbours"], answer: [0],
      why: "LinearLayout places its children in one row or one column, which suits forms and simple lists." },
    { q: "What is a View in Android?", points: 1,
      options: ["A file with all the texts of the application (such as strings.xml)", "A single visual UI element (such as TextView or Button), from the View class", "A right that the user gives to the application (such as CAMERA)", "A list of the activities that are open (such as the back stack)"], answer: [1],
      why: "Views are the visual components; they are instances of the View class and its subclasses." },
    { q: "Which view lets the user type text?", points: 1,
      options: ["TextView", "EditText", "ImageView", "ProgressBar"], answer: [1],
      why: "EditText accepts user input; getText() reads it and setText() sets it. TextView only displays non-editable text." },
    { q: "What is a Toast?", points: 1,
      options: ["A window that waits until the user presses OK", "A short message shown briefly that disappears by itself", "A group of buttons where one can be chosen", "A picture that the app shows while it starts"], answer: [1],
      why: "A Toast shows a brief message and vanishes on its own: Toast.makeText(...).show()." },
    { q: "To react to a button being clicked, you attach…", points: 1,
      options: ["An OnCreateListener with setContentView()", "An OnClickListener with setOnClickListener()", "An Intent filter with the category LAUNCHER", "A ContentProvider with getContentResolver()"], answer: [1],
      why: "setOnClickListener() registers an OnClickListener whose onClick() runs when the view is clicked." },
    { q: "How do you get a reference to a view in Java to change it?", points: 1,
      options: ["setContentView(R.id.name)", "findViewById(R.id.name)", "new TextView(R.id.name)", "getString(R.string.name)"], answer: [1],
      why: "findViewById returns the view object for the given id, so you can then call setText(), setVisibility(), etc." },
    { q: "What does a ConstraintLayout allow?", points: 2,
      options: ["Positioning views relative to one another", "Better performance than a RelativeLayout", "Horizontal and vertical constraints between views", "Automatic adaptation of the interface with no constraints defined"], answer: [0, 1, 2],
      why: "ConstraintLayout positions views relatively with horizontal and vertical constraints and is more efficient than RelativeLayout. It does not adapt automatically; you must set the constraints." },
    { q: "Which are Android event listeners?", points: 2,
      options: ["OnClickListener", "OnLongClickListener", "OnItemSelectedListener (for a spinner)", "OnCreate()"], answer: [0, 1, 2],
      why: "OnClickListener, OnLongClickListener and OnItemSelectedListener handle interactions. onCreate() is a lifecycle method, not a listener." },
    { q: "Which layout displays only one child view at a time, filling the screen?", points: 2,
      options: ["LinearLayout", "FrameLayout", "TableLayout", "GridLayout"], answer: [1],
      why: "FrameLayout shows a single child view at a time, often used for one full-screen view." },
    { q: "What is the difference between a CheckBox and a RadioButton?", points: 2,
      options: ["CheckBox: exactly one choice. RadioButton in a group: one or more", "CheckBox: one or more choices. RadioButton in a group: exactly one", "CheckBox: a choice that is saved. RadioButton: a choice that is lost", "CheckBox: only for text. RadioButton: only for numbers and dates"], answer: [1],
      why: "CheckBoxes let the user pick several options; RadioButtons grouped in a RadioGroup let the user pick exactly one." },
    { q: "To change a TextView's text at runtime, the correct steps are:", points: 2,
      options: ["Open the layout with setContentView(R.layout.x), then edit the XML", "Get the view with findViewById(R.id.x), then call setText()", "Change the value in strings.xml, then call onCreate() again", "Create the text with new String(), then add it to the manifest"], answer: [1],
      why: "You obtain the view reference by id and call setText() on it to update the displayed text." },
    { q: "Which view would you use for a drop-down list of options?", points: 2,
      options: ["SeekBar", "Spinner", "ProgressBar", "Toast"], answer: [1],
      why: "A Spinner shows a drop-down list the user can choose from. A SeekBar is a slider; a ProgressBar shows progress." }
  ]
});
