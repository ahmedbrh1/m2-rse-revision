RS.chapter("mobile", "sqlite", {
  lead: "How an Android app stores data that survives being closed: SQLite, a tiny file-based database. You learn the SQL (Structured Query Language, the language of databases) for CRUD (Create, Read, Update, Delete) and the Android classes that run it.",

  youtube: "",

  course: [
    {
      title: "What SQLite is",
      source: "Chapter 6, slides 2 to 4",
      html: `
<p><b>SQLite</b> is a lightweight, self-contained, <b>serverless</b> relational database engine. Created in 2000, written in C and open source, it is designed to be <b>embedded directly inside an app</b>. Its key traits:</p>
<ul>
<li><b>Lightweight</b>: under 500 KB, ideal for mobile devices with limited resources.</li>
<li><b>No server</b>: unlike MySQL or PostgreSQL, there is no separate server process; the database runs inside the app.</li>
<li><b>File-based</b>: all data lives in a <b>single flat file</b> (<code>.sqlite</code> or <code>.db</code>), so it is simple to manage and deploy.</li>
</ul>
<p>In mobile apps it gives <b>persistence</b> (data survives after the app closes), good performance for search/add/update/delete, and structured storage. Typical uses: contacts, notes apps, browsing history.</p>`
    },
    {
      title: "Tables, columns and data types",
      source: "Chapter 6, slides 5 to 8",
      html: `
<p>A database stores information in a structured way, following a <b>schema</b>. Its basic unit is the <b>table</b>. A table is made of:</p>
<ul>
<li><b>Tuples / records</b>: the <b>rows</b>, each one entry.</li>
<li><b>Attributes</b>: the <b>columns</b>, each a type of information.</li>
</ul>
<p>SQLite's data types:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Type</th><th>Holds</th></tr></thead><tbody>
<tr><td><b>INTEGER</b></td><td>Whole numbers (1, 42, -5)</td></tr>
<tr><td><b>REAL</b></td><td>Decimal numbers (3.14, -0.5)</td></tr>
<tr><td><b>TEXT</b></td><td>Strings (names, addresses)</td></tr>
<tr><td><b>BLOB</b></td><td>Raw binary data (images, audio, files)</td></tr>
<tr><td><b>NULL</b></td><td>The absence of a value</td></tr>
</tbody></table></div>
<div class="extra"><p><b>Note: dynamic typing.</b> SQLite does not strictly enforce the declared type: a column declared INTEGER can actually hold TEXT. It works, but it is discouraged, for consistency keep to the declared type.</p></div>`
    },
    {
      title: "Creating a table",
      source: "Chapter 6, slides 9 and 10",
      html: `
<p>Before adding data you define the table's structure, its columns and their types:</p>
<pre><code>CREATE TABLE table_name (
  column1 TYPE,
  column2 TYPE,
  ...
);</code></pre>
<p>An example with a primary key:</p>
<pre><code>CREATE TABLE Utilisateur (
  ID    INTEGER PRIMARY KEY AUTOINCREMENT,
  Nom   TEXT NOT NULL,
  Age   INTEGER,
  Metier TEXT
);</code></pre>
<p><code>PRIMARY KEY AUTOINCREMENT</code> gives each row a unique, automatically increasing id. <code>NOT NULL</code> forces a column to always have a value.</p>`
    },
    {
      title: "CRUD: the four operations",
      source: "Chapter 6, slides 11 to 14",
      html: `
<p><b>CRUD</b> is the four basic operations on data: <b>Create, Read, Update, Delete</b>. The first video runs them on the <code>Utilisateur</code> table.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Operation</th><th>SQL</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Create</b></td><td><code>INSERT INTO</code></td><td><code>INSERT INTO Utilisateur (Nom, Age, Metier) VALUES ('Rachid', 29, 'Développeur');</code></td></tr>
<tr><td><b>Read</b></td><td><code>SELECT</code></td><td><code>SELECT * FROM Utilisateur WHERE Age &gt; 30;</code></td></tr>
<tr><td><b>Update</b></td><td><code>UPDATE … SET … WHERE</code></td><td><code>UPDATE Utilisateur SET Metier = 'Chirurgien' WHERE Nom = 'Karim';</code></td></tr>
<tr><td><b>Delete</b></td><td><code>DELETE FROM … WHERE</code></td><td><code>DELETE FROM Utilisateur WHERE Nom = 'Asma';</code></td></tr>
</tbody></table></div>
<p>The <b>WHERE</b> clause chooses which rows an operation affects; without it, <code>UPDATE</code> or <code>DELETE</code> would hit every row. More SQL you may meet: <code>AVG()</code>, <code>COUNT(*)</code>, <code>GROUP BY</code>, <code>ORDER BY … ASC</code>, <code>LIKE '%DB%'</code>.</p>`
    },
    {
      title: "Running SQL from Android: SQLiteDatabase and Cursor",
      source: "Chapter 6, slides 15 to 19",
      html: `
<p>The <b>SQLiteDatabase</b> class is the main Android class for creating, deleting and querying the database. Two key methods:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Method</th><th>Use for</th></tr></thead><tbody>
<tr><td><b>execSQL(sql)</b></td><td>A query with <b>no result</b>: CREATE, INSERT, UPDATE, DELETE</td></tr>
<tr><td><b>rawQuery(sql, args)</b></td><td>A <b>SELECT</b> that returns rows; it returns a <b>Cursor</b></td></tr>
</tbody></table></div>
<p>Use <b>placeholders</b> (<code>?</code>) with arguments, which is safer than building the string by hand:</p>
<pre><code>db.execSQL("DELETE FROM Person WHERE FirstName=? AND SecondName=?",
           new String[]{ "Ali", "Ilyes" });
Cursor c = db.rawQuery("SELECT * FROM Person WHERE FirstName = ?",
                       new String[]{ "John" });</code></pre>
<h4>The Cursor</h4>
<p>A <b>Cursor</b> gives read access to the rows a SELECT returned. You walk them one by one. Key methods: <code>moveToFirst()</code>, <code>moveToNext()</code>; <code>getString(i)</code>, <code>getInt(i)</code>; <code>getCount()</code>, <code>getColumnCount()</code>; <code>isAfterLast()</code>; and <code>close()</code> to free resources. The second video walks a Cursor.</p>
<pre><code>if (cursor.moveToFirst()) {
  do {
    String name = cursor.getString(cursor.getColumnIndex("FirstName"));
  } while (cursor.moveToNext());
}
cursor.close();</code></pre>`
    },
    {
      title: "SQLiteOpenHelper: managing the database",
      source: "Chapter 6, slides 20 to 22",
      html: `
<p><b>SQLiteOpenHelper</b> is an abstract Android class that simplifies database management. It handles <b>creating</b> the database if it does not exist and <b>upgrading</b> it when the version changes. You override two callbacks:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Method</th><th>Called when</th><th>You do</th></tr></thead><tbody>
<tr><td><b>onCreate(db)</b></td><td>The database does not exist yet (first run)</td><td>Create the tables, optionally fill them with initial data</td></tr>
<tr><td><b>onUpgrade(db, oldV, newV)</b></td><td>The app's database version is higher than the stored one (the user updated the app)</td><td>Update the tables to the new schema</td></tr>
</tbody></table></div>
<pre><code>public void onCreate(SQLiteDatabase db) {
  db.execSQL("CREATE TABLE Contacts (ID INTEGER PRIMARY KEY, Name TEXT, Phone TEXT)");
}</code></pre>
<p>So the pattern: <b>SQLiteOpenHelper</b> creates and upgrades, <b>SQLiteDatabase</b> runs the queries (<code>execSQL</code> / <code>rawQuery</code>), and a <b>Cursor</b> reads the results.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>SQLite</h3><table><tbody>
<tr><td>What</td><td>lightweight, serverless, file-based relational DB</td></tr>
<tr><td>Storage</td><td>one file (.db); embedded in the app</td></tr>
<tr><td>Why</td><td>persistence: data survives the app closing</td></tr>
<tr><td>Types</td><td>INTEGER, REAL, TEXT, BLOB, NULL</td></tr></tbody></table></div>
<div><h3>SQL / CRUD</h3><table><tbody>
<tr><td>Create</td><td>INSERT INTO</td></tr>
<tr><td>Read</td><td>SELECT … WHERE</td></tr>
<tr><td>Update</td><td>UPDATE … SET … WHERE</td></tr>
<tr><td>Delete</td><td>DELETE FROM … WHERE</td></tr>
<tr><td>Make a table</td><td>CREATE TABLE (col TYPE, …)</td></tr></tbody></table></div>
<div><h3>Android classes</h3><ul>
<li>SQLiteDatabase: execSQL() (no result: CREATE/INSERT/UPDATE/DELETE), rawQuery() (SELECT → Cursor).</li>
<li>Cursor: moveToFirst/moveToNext, getString/getInt, close().</li>
<li>SQLiteOpenHelper: onCreate() (first run, make tables), onUpgrade() (version change).</li></ul></div>
<div><h3>Key points</h3><ul>
<li>WHERE picks which rows; without it UPDATE/DELETE hit every row.</li>
<li>Use ? placeholders with arguments.</li>
<li>Always close() a Cursor.</li></ul></div>`,

  quiz: [
    { q: "What is SQLite?", points: 1,
      options: ["A large database server that all the phones share over the Internet", "A lightweight, serverless, file-based relational database embedded in the app", "A language for the screens, with a small file for each activity", "A cloud service of Google that saves the preferences of each user"], answer: [1],
      why: "SQLite is a small, serverless relational engine that stores data in a single file inside the app, ideal for mobile." },
    { q: "Where does SQLite store its data?", points: 1,
      options: ["In a table on a distant server (.sql)", "In a single flat file (.db / .sqlite)", "In the memory, until the app is closed", "In the manifest of the application (.xml)"], answer: [1],
      why: "All the data lives in one file, which makes it simple to manage and keeps data after the app closes (persistence)." },
    { q: "What does CRUD stand for?", points: 1,
      options: ["Compile, Run, Update, Deploy", "Create, Read, Update, Delete", "Copy, Rename, Undo, Delete", "Connect, Receive, Upload, Download"], answer: [1],
      why: "CRUD is the four basic data operations: Create (INSERT), Read (SELECT), Update (UPDATE), Delete (DELETE)." },
    { q: "Which SQL command reads data from a table?", points: 1,
      options: ["INSERT INTO", "SELECT", "UPDATE", "DROP"], answer: [1],
      why: "SELECT reads rows, optionally filtered with a WHERE clause." },
    { q: "Which SQLiteDatabase method runs a SELECT and returns results?", points: 1,
      options: ["execSQL(), which returns a String", "rawQuery(), which returns a Cursor", "insert(), which returns a List", "getWritableDatabase(), which returns a row"], answer: [1],
      why: "rawQuery runs a SELECT and returns a Cursor to read the rows. execSQL is for queries with no result." },
    { q: "Which method runs a CREATE, INSERT, UPDATE or DELETE (no result returned)?", points: 1,
      options: ["rawQuery()", "execSQL()", "moveToNext()", "getString()"], answer: [1],
      why: "execSQL runs statements that return no rows: CREATE, INSERT, UPDATE, DELETE." },
    { q: "What is a Cursor used for?", points: 1,
      options: ["Choosing the place of a view on the screen", "Reading and walking through the rows returned by a query", "Opening the database in write mode only", "Sending the rows to another application"], answer: [1],
      why: "A Cursor gives read access to a query's results; you move through rows with moveToFirst/moveToNext and read columns with getString/getInt." },
    { q: "When is SQLiteOpenHelper's onCreate() called?", points: 1,
      options: ["Each time the app starts, so that the tables are always empty", "When the database does not exist yet, so you create the tables", "When the user logs in, so that each person has a new file", "When the screen turns, because the activity is created again"], answer: [1],
      why: "onCreate runs once, when the database is first created; you create the tables (and optional initial data) there." },
    { q: "Which are valid SQLite data types?", points: 2,
      options: ["INTEGER and REAL", "TEXT", "BLOB and NULL", "BOOLEAN and ARRAY"], answer: [0, 1, 2],
      why: "SQLite has INTEGER, REAL, TEXT, BLOB and NULL. There is no dedicated BOOLEAN or ARRAY type." },
    { q: "Which are methods of the Cursor class?", points: 2,
      options: ["moveToFirst() and moveToNext()", "getString(i) and getInt(i)", "close()", "execSQL()"], answer: [0, 1, 2],
      why: "A Cursor moves with moveToFirst/moveToNext, reads with getString/getInt, and must be closed with close(). execSQL belongs to SQLiteDatabase." },
    { q: "Which statement creates a table correctly?", points: 2,
      options: ["CREATE Users TABLE (id INTEGER, name TEXT) PRIMARY", "CREATE TABLE Users (id INTEGER PRIMARY KEY, name TEXT)", "INSERT TABLE Users (id INTEGER KEY, name TEXT)", "NEW TABLE Users VALUES (id INTEGER, name TEXT)"], answer: [1],
      why: "CREATE TABLE name (column TYPE, ...) is the SQL syntax; PRIMARY KEY marks the unique id column." },
    { q: "When is onUpgrade(db, oldVersion, newVersion) called?", points: 2,
      options: ["When the app is installed for the first time, to create the tables", "When the version number is higher than before, to change the tables", "When a query is slow, to build an index for the largest table", "When the last Cursor is closed, to free the memory of the tables"], answer: [1],
      why: "onUpgrade runs when the app's database version is higher than the stored one, so the schema can be migrated." },
    { q: "To delete only the rows where Nom is 'Asma', which statement is correct?", points: 2,
      options: ["DELETE Nom = 'Asma' FROM Utilisateur", "DELETE FROM Utilisateur WHERE Nom = 'Asma'", "DROP TABLE Utilisateur WHERE Nom = 'Asma'", "UPDATE Utilisateur SET Nom = 'Asma'"], answer: [1],
      why: "The WHERE clause limits the delete to matching rows. Without WHERE, DELETE FROM would remove every row." },
    { q: "What does SQLite's dynamic typing mean?", points: 2,
      options: ["A column changes its name when the type of its value changes", "A column accepts a value of another type than the declared one", "A column refuses every value that has not the declared type", "A column only accepts text, and numbers must be converted"], answer: [1],
      why: "SQLite does not strictly enforce the declared column type, so an INTEGER column can hold TEXT, though keeping to the declared type is best for consistency." }
  ]
});
