RS.chapter("mobile", "labs", {
  lead: "The labs of this year as one story: an app that manages the students of a university. You follow it from the idea to the file that you publish.",

  youtube: "",

  course: [
    {
      title: "One app, six steps",
      source: "TP 2, slides 4 to 12, and its version of 12 November",
      html: `
<p>The labs build one app, <b>Gestion des étudiants</b> (student management). A university wants to add a student, check the information, and show the list of the students. Every app follows the same six steps:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Step</th><th>What you do</th></tr></thead><tbody>
<tr><td>1. <b>Needs analysis</b> (analyse des besoins)</td><td>The goal, the users, the functions. Result: the specification (cahier des charges)</td></tr>
<tr><td>2. <b>Interface design</b> (conception de l'interface graphique)</td><td>The screens, the components, the layouts, the colours and the sizes</td></tr>
<tr><td>3. <b>Technical design</b> (conception technique)</td><td>The navigation, the database, the UML <small>(Unified Modeling Language: standard diagrams to design a program)</small> diagrams that are needed</td></tr>
<tr><td>4. <b>Programming</b></td><td>Java or Kotlin: the events, the navigation, the data (SQLite, Room, API<small>, Application Programming Interface: the functions of another program</small>)</td></tr>
<tr><td>5. <b>Compile, test, debug</b></td><td>Run on the emulator, check every function, correct the errors</td></tr>
<tr><td>6. <b>Install and deploy</b></td><td>Build the APK <small>(Android Package: the file that installs the app)</small> or the AAB <small>(Android App Bundle: the file sent to Google Play, which makes the APK for each phone)</small>, sign the app, then maintain and update it</td></tr>
</tbody></table></div>
<p>Programming is only step 4. Before it, you must know what the user needs. For our app: enter the data of a student, check that no field is empty, save, and show what was saved. The data are the last name (nom), the first name (prénom), the student number (matricule) and the speciality (spécialité).</p>`
    },
    {
      title: "Android Studio: know your tools",
      source: "TP 1, slides 5 to 13",
      html: `
<p><b>Android Studio</b> is the official environment for Android. In one program you create the project, draw the screens, write the code, compile, test and debug.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Window</th><th>Role</th></tr></thead><tbody>
<tr><td>Menu Bar, Toolbar</td><td>All the main commands, and quick access to the tools</td></tr>
<tr><td><b>Project</b></td><td>The files of the project</td></tr>
<tr><td><b>Code Editor</b></td><td>Write and change the code</td></tr>
<tr><td><b>Design Editor</b></td><td>Draw the screens</td></tr>
<tr><td><b>Logcat</b></td><td>The messages and the errors of the app</td></tr>
<tr><td><b>Build</b></td><td>The result of the compilation</td></tr>
<tr><td><b>Device Manager</b></td><td>The emulators</td></tr>
</tbody></table></div>
<h4>Create a project</h4>
<p>New Project, Empty Activity, then the name, the language and the minimum SDK <small>(Software Development Kit: here, the oldest version of Android that can run the app)</small>, then Finish. Wait until the <b>Gradle</b> synchronisation ends. The folders:</p>
<ul>
<li><code>manifests</code>: the file <code>AndroidManifest.xml</code>;</li>
<li><code>java</code>: the classes;</li>
<li><code>res</code>: the resources, with <code>drawable</code> (images), <code>layout</code> (the XML of the screens<small>; eXtensible Markup Language: text with tags</small>) and <code>values</code> (colours, texts, styles);</li>
<li><b>Gradle Scripts</b>: the configuration of the project.</li>
</ul>
<h4>The Design Editor</h4>
<p>Three panels help you: the <b>Palette</b> (the components that you can add), the <b>Component Tree</b> (what is already on the screen) and <b>Attributes</b> (the properties of the selected component). There are three modes: <b>Design</b> (the drawing), <b>Code</b> (the XML) and <b>Split</b> (both). When you drag a component to the screen, Android Studio writes the XML for you.</p>
<p>To remember: <b>XML describes the screen, Java gives it its functions.</b></p>
<h4>The emulator</h4>
<p>The emulator is a virtual phone on the computer. Device Manager, Create Virtual Device, choose a model (for example a Pixel), choose a system image, finish, start. Then press <b>Run</b>, the green triangle.</p>`
    },
    {
      title: "Find an error, then build the app",
      source: "TP 1, slides 14 to 16",
      html: `
<p>The <b>debugger</b> (débogueur) shows what the program does <b>while it runs</b>. It helps you with logic errors: the app starts, but the result is wrong.</p>
<ol>
<li>Open <code>MainActivity.java</code> and choose an instruction.</li>
<li>Click in the left margin. This places a <b>breakpoint</b> (point d'arrêt).</li>
<li>Start the app with <b>Debug</b>, not with Run.</li>
<li>The app stops at this line. The <b>Variables</b> window shows the values at this moment.</li>
<li><b>Step Over</b> runs the next line. <b>Resume Program</b> continues to the end, or to the next breakpoint.</li>
</ol>
<p>When the app works, the <b>Build</b> menu makes one of two files:</p>
<div class="scroll"><table class="stack"><thead><tr><th>File</th><th>Meaning</th><th>Use it to</th></tr></thead><tbody>
<tr><td><b>APK</b></td><td>Android Package Kit</td><td>Install the app directly on a device</td></tr>
<tr><td><b>AAB</b></td><td>Android App Bundle</td><td>Publish the app on Google Play</td></tr>
</tbody></table></div>`
    },
    {
      title: "Design the screens in four steps",
      source: "TP 3, slides 4 to 19; TP 2, slides 13 to 18",
      html: `
<p>First, draw a <b>mock-up</b> (maquette) on paper, with the place of each component. Then:</p>
<h4>1. List the screens</h4>
<p>One screen does one task. Our app has five: home, add a student, list of the students, change the data, details of one student.</p>
<h4>2. Add the components (views)</h4>
<p>For the screen “add a student”:</p>
<div class="scroll"><table class="stack"><thead><tr><th>View</th><th>Used for</th></tr></thead><tbody>
<tr><td><code>TextView</code></td><td>The titles and the names of the fields</td></tr>
<tr><td><code>EditText</code></td><td>Last name, first name, student number</td></tr>
<tr><td><code>AutoCompleteTextView</code></td><td>The speciality, chosen in a list, with automatic completion</td></tr>
<tr><td><code>MaterialButton</code></td><td>The buttons Save (Enregistrer) and Reset (Réinitialiser)</td></tr>
<tr><td><code>ImageButton</code></td><td>The navigation buttons Back and Home</td></tr>
<tr><td><code>ImageView</code></td><td>The logo, the icons, the drawing</td></tr>
</tbody></table></div>
<h4>3. Arrange them with layouts</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Layout</th><th>Its place in our screen</th></tr></thead><tbody>
<tr><td><code>ConstraintLayout</code></td><td>The main container, and the precise position of icon, name and field</td></tr>
<tr><td><code>LinearLayout</code> (horizontal)</td><td>The top bar: Back, logo, title, Home</td></tr>
<tr><td><code>LinearLayout</code> (vertical)</td><td>The form: the fields, then the buttons</td></tr>
<tr><td><code>FrameLayout</code></td><td>The bottom of the page: a drawing with a text over it</td></tr>
<tr><td><code>ScrollView</code></td><td>The middle, if the content is higher than the screen</td></tr>
</tbody></table></div>
<h4>4. Set the properties</h4>
<p>In the panel Attributes: <code>id</code> (the unique name), <code>layout_width</code> and <code>layout_height</code>, <code>text</code>, <code>textSize</code>, <code>textColor</code>, <code>background</code>, <code>padding</code> (space <b>inside</b> the component), <code>layout_margin</code> (space <b>around</b> it), <code>gravity</code> (where the content stands inside), <code>visibility</code> and <code>enabled</code>.</p>`
    },
    {
      title: "Five rules for a good screen",
      source: "TP 3, slides 20 and 21",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Rule</th><th>What it asks</th></tr></thead><tbody>
<tr><td><b>Simplicity</b> (simplicité)</td><td>Do not overload the screen</td></tr>
<tr><td><b>Consistency</b> (cohérence)</td><td>The same style of buttons, colours and fonts everywhere</td></tr>
<tr><td><b>Readability</b> (lisibilité)</td><td>Texts that everybody can read</td></tr>
<tr><td><b>Accessibility</b> (accessibilité)</td><td>Easy to use for different kinds of users</td></tr>
<tr><td><b>Responsiveness</b> (réactivité)</td><td>The interface fits different sizes of screen</td></tr>
</tbody></table></div>
<p>Google's design system, <b>Material Design</b>, gives recommendations for the colours, the components, the animations and the interactions.</p>
<p>In one sentence: the <b>layouts</b> are the structure of the screen, the <b>views</b> are what the user sees and touches.</p>`
    },
    {
      title: "Two ways to navigate",
      source: "TP 4, slides 4 to 17",
      html: `
<p><b>Navigation</b> is how the user moves from one screen to another. Android has two tools.</p>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>Intent</th><th>Navigation Component</th></tr></thead><tbody>
<tr><td>What it is</td><td>A message to the Android system. It is a part of Android itself</td><td>A set of libraries of Android <b>Jetpack</b></td></tr>
<tr><td>It moves between</td><td>Activities, or to another app</td><td>Destinations, usually <b>fragments</b> in one activity</td></tr>
<tr><td>Example</td><td>Open a web page, share a text</td><td>From the home screen to the list</td></tr>
</tbody></table></div>
<p>The lab compares an Intent with a letter that you give to the post office. You write the exact name of the receiver (<b>explicit</b>), or “to anybody who can do this” (<b>implicit</b>).</p>
<h4>The words of the Navigation Component</h4>
<ul>
<li><b>Fragment</b>: a part of the interface. Several fragments live in one activity, one after the other.</li>
<li><b>Destination</b>: a screen that you can reach, most often a fragment.</li>
<li><b>Action</b>: a path from one destination to another. It is drawn as an arrow.</li>
<li><b>Navigation graph</b> (graphe de navigation): the XML file, in <code>res/navigation/</code>, with all the destinations and all the paths.</li>
<li><b>Start destination</b>: the first screen. It has a small house in the drawing.</li>
<li><b>NavHostFragment</b>: the container in the activity, where the screens appear.</li>
<li><b>NavController</b>: the object that runs the navigation from the code.</li>
</ul>
<p><b>They work together.</b> In our app, <code>MainActivity</code> holds three fragments (home, list, add), and the Navigation Component moves between them. An Intent is used to open another activity, or an app outside. The first video shows the graph.</p>`
    },
    {
      title: "Six principles of navigation",
      source: "TP 4, slides 18 to 26",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Principle</th><th>What the user gets</th></tr></thead><tbody>
<tr><td><b>Hierarchy</b>: home → list → details</td><td>Always knows the place in the app</td></tr>
<tr><td><b>Fixed start destination</b></td><td>The same entry and the same exit, every time</td></tr>
<tr><td><b>Stack of destinations</b> (back stack)</td><td>A simple history, easy to predict</td></tr>
<tr><td><b>Back is possible</b></td><td>Can return at any moment</td></tr>
<tr><td><b>The state is kept</b></td><td>Never loses the work: the position, the text already typed</td></tr>
<tr><td><b>Consistency</b></td><td>The same buttons do the same thing everywhere</td></tr>
</tbody></table></div>
<h4>The back stack</h4>
<p>Each new screen is put <b>on top</b> of the stack. The top is the screen that you see. The bottom is always the <b>start destination</b>. The Back button removes the top, and the screen under it appears again, as the user left it. If only the start destination is left, Back closes the app.</p>
<h4>Good practice</h4>
<ul>
<li>The main functions are visible on the first screen.</li>
<li>Three levels at most.</li>
<li>No dead end: every screen leads somewhere, and the user can always leave.</li>
<li>Each screen says where the user is.</li>
<li>Few destinations, with a word under each icon.</li>
</ul>`
    },
    {
      title: "Draw the navigation graph",
      source: "TP 4, slides 27 to 38",
      html: `
<p>The <b>Navigation Editor</b> draws the graph with the mouse. Android Studio writes the XML.</p>
<ol>
<li><b>Create the file.</b> Right click on <code>res</code>, New, Android Resource File, name <code>nav_graph</code>, type <b>Navigation</b>.</li>
<li><b>Add the screens.</b> New Destination, Create new destination, Fragment (Blank). For example the class <code>AccueilFragment</code> with the layout <code>fragment_accueil</code>.</li>
<li><b>Choose the first screen.</b> Select it and click the house (Assign start destination). In the XML it is the attribute <code>app:startDestination</code>.</li>
<li><b>Draw the actions.</b> Drag the small circle on the right side of a screen to another screen. The arrow gets a name such as <code>action_accueilFragment_to_listeFragment</code>.</li>
<li><b>Add the arguments.</b> An argument is a value that a screen needs, for example the number of the student to show. You declare it on the <b>destination that receives it</b>, not on the arrow.</li>
<li><b>Connect the graph to the activity.</b> In <code>activity_main.xml</code>, take <b>NavHostFragment</b> from the Palette (Containers), and choose <code>nav_graph</code>. Without it, nothing appears.</li>
</ol>
<p>Two special actions: an arrow from a screen <b>to itself</b> (load it again with another argument), and a <b>global</b> action, which every screen can use (for example, to the settings).</p>
<div class="extra"><p><b>Extra</b> This is what Android Studio writes for two screens and one arrow. You do not need to type it.</p></div>
<pre><code>&lt;navigation app:startDestination="@id/accueilFragment"&gt;
  &lt;fragment android:id="@+id/accueilFragment" android:name="...AccueilFragment"&gt;
    &lt;action android:id="@+id/action_accueilFragment_to_listeFragment"
            app:destination="@id/listeFragment" /&gt;
  &lt;/fragment&gt;
  &lt;fragment android:id="@+id/listeFragment" android:name="...ListeFragment" /&gt;
&lt;/navigation&gt;</code></pre>`
    },
    {
      title: "The database: two tables and one key",
      source: "TP 5, slides 6 to 21, and the code at the end",
      html: `
<p>The data must stay when the app is closed, so the app needs a database. SQLite is in the app; there is no server.</p>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>SQLite</th><th>MySQL</th></tr></thead><tbody>
<tr><td>Architecture</td><td>No server</td><td>Client and server</td></tr>
<tr><td>The data are</td><td>In a local file</td><td>On a database server</td></tr>
<tr><td>Users at the same time</td><td>Few writings at the same time</td><td>Many users</td></tr>
<tr><td>Used in</td><td>Mobile and embedded apps</td><td>Web apps, systems with many users</td></tr>
<tr><td>Administration</td><td>Simple</td><td>More advanced</td></tr>
</tbody></table></div>
<p>Before the code: which data do we keep, in which tables, with which keys? Our app has <b>two tables</b>. A speciality has many students, and a student has only one speciality: this is a <b>1 to N</b> relation. The <b>foreign key</b> (clé étrangère) <code>id_specialite</code> links them.</p>
<pre><code>CREATE TABLE Specialite (
  id_specialite  INTEGER PRIMARY KEY AUTOINCREMENT,
  nom_specialite TEXT NOT NULL UNIQUE
);
CREATE TABLE Etudiant (
  id_etudiant   INTEGER PRIMARY KEY AUTOINCREMENT,
  nom           TEXT NOT NULL,
  prenom        TEXT NOT NULL,
  matricule     TEXT NOT NULL UNIQUE,
  id_specialite INTEGER NOT NULL,
  FOREIGN KEY (id_specialite) REFERENCES Specialite(id_specialite)
);</code></pre>
<p>On the slides, the primary key of <code>Etudiant</code> is the <code>matricule</code>. The complete code of the lab adds <code>id_etudiant</code> and keeps the <code>matricule</code> unique. Both are correct.</p>`
    },
    {
      title: "DatabaseHelper: one class for the database",
      source: "TP 5, slides 14 to 26, and the code at the end",
      html: `
<p>Android gives three tools, and you write the fourth:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Name</th><th>Who writes it</th><th>Role</th></tr></thead><tbody>
<tr><td>SQLiteOpenHelper</td><td>Android</td><td>Creates, opens and updates the database</td></tr>
<tr><td><b>DatabaseHelper</b></td><td><b>You</b></td><td>Extends SQLiteOpenHelper: the tables and all the methods of our app</td></tr>
<tr><td>SQLiteDatabase</td><td>Android</td><td>The open database: <code>insert()</code>, <code>update()</code>, <code>delete()</code>, <code>query()</code>, <code>rawQuery()</code>, <code>execSQL()</code></td></tr>
<tr><td>Cursor</td><td>Android</td><td>Reads the result of a SELECT, row by row</td></tr>
</tbody></table></div>
<pre><code>public class DatabaseHelper extends SQLiteOpenHelper {

  public DatabaseHelper(Context context) {
    super(context, "GestionEtudiants.db", null, 1);    // name, version
  }
  @Override
  public void onConfigure(SQLiteDatabase db) {
    super.onConfigure(db);
    db.setForeignKeyConstraintsEnabled(true);          // check the foreign keys
  }
  @Override
  public void onCreate(SQLiteDatabase db) {
    db.execSQL("CREATE TABLE Specialite (...)");       // the two tables
    db.execSQL("CREATE TABLE Etudiant (...)");
  }
  @Override
  public void onUpgrade(SQLiteDatabase db, int oldVersion, int newVersion) {
    db.execSQL("DROP TABLE IF EXISTS Etudiant");       // first the table with the foreign key
    db.execSQL("DROP TABLE IF EXISTS Specialite");
    onCreate(db);
  }
  public long ajouterEtudiant(String nom, String prenom, String matricule, int idSpecialite) {
    SQLiteDatabase db = this.getWritableDatabase();
    ContentValues values = new ContentValues();        // column -> value
    values.put("nom", nom);
    values.put("prenom", prenom);
    values.put("matricule", matricule);
    values.put("id_specialite", idSpecialite);
    return db.insert("Etudiant", null, values);        // the id of the new row
  }
}</code></pre>
<ul>
<li><code>getWritableDatabase()</code> to write, <code>getReadableDatabase()</code> to read.</li>
<li><code>ContentValues</code> holds the values of one row: the name of a column, and its value.</li>
<li>To change or delete one student: <code>db.update("Etudiant", values, "id_etudiant = ?", ...)</code> and <code>db.delete("Etudiant", "id_etudiant = ?", ...)</code>.</li>
</ul>
<p>Do not confuse the two files. <code>DatabaseHelper.java</code> contains the <b>code</b>. <code>GestionEtudiants.db</code> contains the <b>data</b>; Android creates it in the private memory of the app when the database is opened for the first time. To check it, open the <b>Database Inspector</b> of Android Studio: are the two tables there, and the rows? The second video follows a student from the button to the file.</p>
<div class="extra"><p><b>Extra</b> The <code>onUpgrade()</code> of the lab deletes the tables, so it deletes the data too. That is fine for a lab. A real app moves the data to the new tables.</p></div>`
    },
    {
      title: "Ask the database",
      source: "TP 5, slides 27 and 28, and the code at the end",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Question of the lab</th><th>SQL</th></tr></thead><tbody>
<tr><td>Show all the students</td><td><code>SELECT * FROM Etudiant;</code></td></tr>
<tr><td>Only the speciality number 1 (Informatique)</td><td><code>SELECT * FROM Etudiant WHERE id_specialite = 1;</code></td></tr>
<tr><td>Student 101: the first name becomes Mohamed</td><td><code>UPDATE Etudiant SET prenom = 'Mohamed' WHERE matricule = '101';</code></td></tr>
<tr><td>Delete student 104</td><td><code>DELETE FROM Etudiant WHERE matricule = '104';</code></td></tr>
</tbody></table></div>
<p>A list with the <b>name</b> of the speciality needs both tables. This is a <b>join</b> (jointure):</p>
<pre><code>SELECT Etudiant.*, Specialite.nom_specialite
FROM Etudiant
INNER JOIN Specialite ON Etudiant.id_specialite = Specialite.id_specialite</code></pre>
<p>In the app, <code>rawQuery()</code> runs it and returns a <b>Cursor</b>. You go to the first row with <code>moveToFirst()</code>, to the next with <code>moveToNext()</code>, you read with <code>getString()</code> or <code>getInt()</code>, and you finish with <code>close()</code>.</p>`
    },
    {
      title: "Exercise: a simple calculator",
      source: "Lab “Création d'une calculatrice simple”. It has no solution: the code is ours",
      html: `
<p><b>The task.</b> Two fields for two numbers, a button Addition, a button Subtraction, and a text for the result. If a field is empty or is not a number, show an error message.</p>
<pre><code>EditText n1 = findViewById(R.id.number1);
EditText n2 = findViewById(R.id.number2);
TextView result = findViewById(R.id.result);
Button add = findViewById(R.id.add);

add.setOnClickListener(v -&gt; {
  try {
    double x = Double.parseDouble(n1.getText().toString());
    double y = Double.parseDouble(n2.getText().toString());
    result.setText("Result: " + (x + y));
  } catch (NumberFormatException e) {          // empty field, or not a number
    result.setText("Please enter two numbers");
  }
});</code></pre>
<p>The three moments of every small app are here: <b>find</b> the views (<code>findViewById</code>), <b>wait</b> for the event (<code>setOnClickListener</code>), <b>show</b> the answer (<code>setText</code>). For the subtraction, write a second listener with <code>x - y</code>. The lab then asks for a Reset button, for the multiplication, and for the operation in a <code>Toast</code>.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>The project</h3><table><tbody>
<tr><td>6 steps</td><td>needs, interface, technical design, code, test, deploy</td></tr>
<tr><td>Tools</td><td>Design/Code/Split, Logcat, Device Manager, debugger</td></tr>
<tr><td>Breakpoint</td><td>stops the app at a line; read the variables</td></tr>
<tr><td>APK / AAB</td><td>install on a device / publish on Google Play</td></tr></tbody></table></div>
<div><h3>The screens</h3><table><tbody>
<tr><td>Steps</td><td>list the screens, views, layouts, properties</td></tr>
<tr><td>padding</td><td>space inside the component</td></tr>
<tr><td>layout_margin</td><td>space around the component</td></tr>
<tr><td>5 rules</td><td>simple, consistent, readable, accessible, responsive</td></tr></tbody></table></div>
<div><h3>Navigation</h3><ul>
<li>Intent: between activities, or to another app. Navigation Component: between fragments.</li>
<li>Graph = destinations + actions, in res/navigation/. Shown by a NavHostFragment.</li>
<li>An argument is declared on the destination that receives it.</li>
<li>Back stack: top = visible screen, bottom = start destination. Three levels at most.</li></ul></div>
<div><h3>Database</h3><ul>
<li>Etudiant and Specialite: 1 to N, foreign key id_specialite.</li>
<li>DatabaseHelper (yours) extends SQLiteOpenHelper: onConfigure, onCreate, onUpgrade.</li>
<li>ContentValues + insert() / update() / delete(); rawQuery() returns a Cursor.</li>
<li>.java = the code, .db = the data. Check with the Database Inspector.</li></ul></div>`,

  quiz: [
    { q: "What is the first step of an app project?", points: 1,
      options: ["Programming: write the main activity and its events", "Needs analysis: the goal, the users and the functions", "Technical design: the navigation and the database", "Deployment: the signature and the publication"], answer: [1],
      why: "Before any code, the labs start with the needs: the goal, the target users, the expected functions, and the specification (cahier des charges)." },
    { q: "Which file do you build to publish an app on Google Play?", points: 1,
      options: ["The APK, Android Package Kit", "The AAB, Android App Bundle", "The XML of the main layout", "The JAR of the Java classes"], answer: [1],
      why: "The AAB is the publication format of Google Play. The APK is for a direct installation on a device." },
    { q: "What does a breakpoint do?", points: 1,
      options: ["It stops the app at this line, so that you can read the variables", "It deletes this line from the program when the app is compiled", "It closes the app when the user presses the Back button", "It writes this line in Logcat, and the app continues"], answer: [0],
      why: "Started with Debug, the app stops at the breakpoint. You read the values in the window Variables, then you continue with Step Over or Resume Program." },
    { q: "Which window of Android Studio shows the messages and the errors of the running app?", points: 1,
      options: ["Palette", "Logcat", "Device Manager", "Component Tree"], answer: [1],
      why: "Logcat shows the messages and the errors. The Palette lists the components, the Component Tree shows what is on the screen, and the Device Manager holds the emulators." },
    { q: "In the Navigation Component, what is a destination?", points: 1,
      options: ["A screen that you can reach, most often a fragment", "An arrow between two screens of the graph", "The XML file that contains the whole graph", "The container in the activity where the screens appear"], answer: [0],
      why: "The arrow is an action, the XML file is the navigation graph, and the container is the NavHostFragment." },
    { q: "Which screen is always at the bottom of the back stack?", points: 1,
      options: ["The screen that the user opened last", "The start destination of the app", "The screen with the settings", "The screen that has no action"], answer: [1],
      why: "The app starts with the start destination, and every new screen is put on top of it." },
    { q: "Which class of the database code do you write yourself?", points: 1,
      options: ["SQLiteOpenHelper", "DatabaseHelper", "SQLiteDatabase", "Cursor"], answer: [1],
      why: "DatabaseHelper is your class. It extends SQLiteOpenHelper. The three others come with Android." },
    { q: "What is the difference between padding and layout_margin?", points: 1,
      options: ["padding: space inside the component. layout_margin: space around it", "padding: space around the component. layout_margin: space inside it", "padding: size of the text. layout_margin: size of the component", "padding: width of the border. layout_margin: colour of the border"], answer: [0],
      why: "The padding is between the border of the component and its content. The margin is between the component and its neighbours." },
    { q: "What do the principles of navigation ask for?", points: 2,
      options: ["A fixed start destination", "The state of a screen is kept when the user comes back", "The same rules on all the screens", "At least five levels, so that each screen stays small"], answer: [0, 1, 2],
      why: "Hierarchy, fixed start, back stack, possible return, state kept, consistency. The good practice is three levels at most, not five at least." },
    { q: "Intent and Navigation Component: which sentence is correct?", points: 2,
      options: ["They exclude each other: an app must choose one of them for all its screens", "They work together: the component links the fragments, an Intent opens another activity or app", "They are the same tool: Navigation Component is the new name of the Intent", "They have two roles: the Intent stores the data, the component shows them"], answer: [1],
      why: "The Navigation Component manages the screens inside one activity. The Intent starts another activity, or an app outside. One app can use both." },
    { q: "A screen needs the number of the student that it must show. Where do you declare this argument?", points: 2,
      options: ["On the arrow that leads to the screen", "On the destination that receives it", "On the start destination of the graph", "In the manifest of the application"], answer: [1],
      why: "An argument belongs to the destination that waits for it, not to the action. All the arrows to this screen must then give the value." },
    { q: "The stack contains only the start destination, and the user presses Back. What happens?", points: 2,
      options: ["The app shows the same screen again", "The user leaves the app", "The app opens the last screen again", "The app stops with an error"], answer: [1],
      why: "Back removes the screen on top. When only the start destination is left, there is nothing under it, so Back leaves the app." },
    { q: "How is a student linked to a speciality in the database?", points: 2,
      options: ["The name of the speciality is a part of the student number", "The column id_specialite of Etudiant is a foreign key to Specialite", "The two tables are in two files with the same name", "The Cursor compares each row of the two tables when the app starts"], answer: [1],
      why: "It is a 1 to N relation: many students can have the same id_specialite, and each student has only one." },
    { q: "Which pairs are correct in the code of the lab?", points: 2,
      options: ["onCreate(): creates the two tables", "insert(): adds a row from a ContentValues", "setForeignKeyConstraintsEnabled(true): checks the foreign keys", "onUpgrade(): adds a student to the table"], answer: [0, 1, 2],
      why: "onUpgrade() is called when the version of the database is higher. In the lab, it deletes the tables and creates them again." }
  ]
});
