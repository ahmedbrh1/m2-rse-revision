/* Made by video-studio. Do not edit by hand. */
RS.video("mobile/sqlite", [
 {
  "n": 1,
  "title": "Create, read, update, delete",
  "length": 56,
  "steps": [
   {
    "t": 6.52,
    "title": "An empty table",
    "text": "The table has three columns: a name, an age and a job. For now, it is empty."
   },
   {
    "t": 13.43,
    "title": "Create",
    "text": "C is for create. INSERT INTO adds a new row. Rachid is twenty-nine, and he is a developer. A second one adds Asma, who is forty-one, and a doctor."
   },
   {
    "t": 26.18,
    "title": "Read",
    "text": "R is for read. SELECT returns the rows that match the condition. Older than thirty: only Asma."
   },
   {
    "t": 34.87,
    "title": "Update",
    "text": "U is for update. UPDATE changes existing rows. The WHERE part says which ones. Rachid is now a surgeon."
   },
   {
    "t": 44.93,
    "title": "Delete",
    "text": "D is for delete. DELETE removes the row of Asma. Be careful: without the WHERE part, every row of the table is deleted."
   }
  ]
 },
 {
  "n": 2,
  "title": "Reading rows with a cursor",
  "length": 48,
  "steps": [
   {
    "t": 8.18,
    "title": "The query",
    "text": "The app asks for every person in the table. rawQuery() sends the SELECT, and returns a cursor. No row has been read yet."
   },
   {
    "t": 18.2,
    "title": "moveToFirst()",
    "text": "moveToFirst() puts the finger on the first row. Then getString() reads one column of this row. The name is Ali."
   },
   {
    "t": 27.55,
    "title": "moveToNext()",
    "text": "moveToNext() goes down one row. Read again: Sara. Then the third row. A loop repeats these two lines for every row."
   },
   {
    "t": 38.14,
    "title": "The end",
    "text": "After the last row, moveToNext() returns false, and the loop stops. Then always close the cursor, to free its memory."
   }
  ]
 }
]);
