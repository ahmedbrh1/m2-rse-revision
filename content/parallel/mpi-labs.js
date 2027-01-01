RS.chapter("parallel", "mpi-labs", {
  lead: "The four labs and the lab test of the module, in one chapter. You write MPI programs that say hello, send an array, pass a token around a ring, and add numbers together, and you learn why some of them block.",

  youtube: "",

  course: [
    {
      title: "One program, several processes",
      source: "TP 1, pages 5 to 12",
      html: `
<p>In <b>sequential</b> programming, one process runs one instruction after the other, with one memory. The result is always the same, but the program uses only one core. Parallel programming uses several resources <b>at the same time</b>, to calculate faster or to treat more data.</p>
<p>With MPI <small>(Message Passing Interface: the library that sends messages between processes)</small>, the <b>same program</b> is started several times. This model is called <b>SPMD</b> (Single Program, Multiple Data). Three rules follow:</p>
<ul>
<li>Every process has its <b>own variables</b>, in its own local memory. Nothing is shared.</li>
<li>To exchange data, the processes <b>send messages</b>, with calls to the MPI library.</li>
<li>Good rule: <b>one process per core</b>.</li>
</ul>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>Shared memory</th><th>Distributed memory</th></tr></thead><tbody>
<tr><td>The memory</td><td>One memory for all the processors (SMP<small>, Symmetric MultiProcessing</small>)</td><td>Each node has its own, and a network links them</td></tr>
<tr><td>Library</td><td><b>OpenMP</b></td><td><b>MPI</b></td></tr>
<tr><td>Limit</td><td>The performance stops growing after 8 to 16 cores</td><td>The bandwidth of the network</td></tr>
</tbody></table></div>
<p>All the labs use MPI. It was made for distributed memory; today it also works on shared memory and on hybrid machines.</p>`
    },
    {
      title: "The MPI environment",
      source: "TP 1, pages 12 and 15 to 19",
      html: `
<ul>
<li><b>The library</b>: functions for C, C++ and Fortran. Two open-source versions: <b>MPICH</b> and <b>Open MPI</b>. On Windows: <b>MS-MPI</b> <small>(Microsoft MPI)</small>.</li>
<li><b>The communicator</b> (communicateur): a group of processes that can talk together. By default it is <code>MPI_COMM_WORLD</code>, with <b>all</b> the active processes. (<code>MPI_COMM_SELF</code> contains only the process itself, <code>MPI_COMM_NULL</code> nobody.)</li>
<li><b>The rank</b> (rang): the unique number of a process in its communicator, from 0 to size − 1.</li>
<li><b>The tools</b>: <code>mpicc</code> compiles, <code>mpirun</code> or <code>mpiexec</code> starts the program on several processes.</li>
<li><b>The machine</b>: one computer with several cores, or a cluster of computers on a network.</li>
</ul>
<pre><code>mpicc -o result hello.c      # compile
mpirun -np 4 result          # start 4 processes of this program</code></pre>
<h4>What is in a message?</h4>
<p>Like a letter, a message has two parts:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Part</th><th>Contents</th></tr></thead><tbody>
<tr><td><b>Envelope</b> (enveloppe)</td><td>Rank of the sender, rank of the receiver, communicator, <b>tag</b> (étiquette)</td></tr>
<tr><td><b>Body</b> (corps)</td><td>The data (buffer), their type, their size</td></tr>
</tbody></table></div>`
    },
    {
      title: "The first program: who am I?",
      source: "TP 1, pages 21 and 22; TP 2, exercises 1 and 2, with the correction",
      html: `
<pre><code>#include &lt;stdio.h&gt;
#include &lt;mpi.h&gt;

int main(int argc, char *argv[]) {
  int rank, size;
  MPI_Init(&amp;argc, &amp;argv);                    // start MPI
  MPI_Comm_rank(MPI_COMM_WORLD, &amp;rank);       // my number
  MPI_Comm_size(MPI_COMM_WORLD, &amp;size);       // how many are we?

  if (rank % 2 == 0)
    printf("Process %d (EVEN) of %d\\n", rank, size);
  else
    printf("Process %d (ODD) of %d\\n", rank, size);

  MPI_Finalize();                            // stop MPI
  return 0;
}</code></pre>
<p>Four functions are in <b>every</b> MPI program:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Function</th><th>Role</th></tr></thead><tbody>
<tr><td><code>MPI_Init</code></td><td>Starts the MPI environment</td></tr>
<tr><td><code>MPI_Comm_rank</code></td><td>Gives the number of this process</td></tr>
<tr><td><code>MPI_Comm_size</code></td><td>Gives the number of processes</td></tr>
<tr><td><code>MPI_Finalize</code></td><td>Stops the MPI environment</td></tr>
</tbody></table></div>
<p>All the processes run this same file. The <code>if</code> on the rank is what gives them different work. A fifth function, <code>MPI_Get_processor_name</code>, gives the name of the machine.</p>
<p><b>The order of the lines on the screen is not fixed.</b> Process 3 can print before process 0, because they run at the same time.</p>`
    },
    {
      title: "Send and receive an array",
      source: "TP 2, page 4 and exercise 3, with the correction",
      html: `
<p><b>Point-to-point</b> communication is between two processes: one sends, the other receives. Here, process 1 sends 10 integers to process 4:</p>
<pre><code>int array[10];

if (rank == 1) {
  for (int i = 0; i &lt; 10; i++) array[i] = i + 1;
  MPI_Send(array, 10, MPI_INT, 4, 0, MPI_COMM_WORLD);
}
if (rank == 4) {
  MPI_Recv(array, 10, MPI_INT, 1, 0, MPI_COMM_WORLD, MPI_STATUS_IGNORE);
  for (int i = 0; i &lt; 10; i++) printf("%d ", array[i]);
}</code></pre>
<div class="scroll"><table class="stack"><thead><tr><th>Position</th><th>In MPI_Send</th><th>In MPI_Recv</th></tr></thead><tbody>
<tr><td>1</td><td>The address of the data</td><td>Where to put the data</td></tr>
<tr><td>2 and 3</td><td>How many, and of which type</td><td>The same</td></tr>
<tr><td>4</td><td>The rank of the <b>receiver</b></td><td>The rank of the <b>sender</b></td></tr>
<tr><td>5</td><td>The tag</td><td>The <b>same</b> tag</td></tr>
<tr><td>6</td><td>The communicator</td><td>The communicator, then the status</td></tr>
</tbody></table></div>
<h4>Two conditions</h4>
<ol>
<li><b>The same tag.</b> The tag is a number that the <b>programmer</b> chooses, to separate several messages between the same two processes.</li>
<li><b>The ranks match.</b> The sender aims at 4, and 4 waits for 1.</li>
</ol>
<p>If process 4 waits for a message of process 2, it waits forever: the program is blocked. This is a <b>deadlock</b> (interblocage).</p>
<div class="extra"><p><b>Extra</b> Start this program with at least <b>5</b> processes (<code>-np 5</code>). With 4, the ranks go from 0 to 3, and process 4 does not exist.</p></div>`
    },
    {
      title: "A token in a ring",
      source: "TP 2, exercise 4, with the correction",
      html: `
<p>Process 0 creates a <b>token</b> (jeton). Each process receives it from the one before and gives it to the next, until it is back at process 0.</p>
<pre><code>int token, next = (rank + 1) % size;

if (rank == 0) {
  token = 123;
  MPI_Send(&amp;token, 1, MPI_INT, next, 0, MPI_COMM_WORLD);
  MPI_Recv(&amp;token, 1, MPI_INT, size - 1, 0, MPI_COMM_WORLD, MPI_STATUS_IGNORE);
  printf("The token went around the ring\\n");
} else {
  MPI_Recv(&amp;token, 1, MPI_INT, rank - 1, 0, MPI_COMM_WORLD, MPI_STATUS_IGNORE);
  MPI_Send(&amp;token, 1, MPI_INT, next, 0, MPI_COMM_WORLD);
}</code></pre>
<p><b>Why the modulo?</b> With 4 processes, the next of 3 is (3 + 1) % 4 = <b>0</b>. The last one gives the token to the first one, and the ring is closed.</p>
<p><b>Why is process 0 different?</b> It <b>sends first</b>. If all the processes received first, everybody would wait and nobody would send: a deadlock. The first video follows the token.</p>`
    },
    {
      title: "Four collective operations",
      source: "TP 3, pages 4 to 6",
      html: `
<p>A <b>collective</b> communication does in one call what would need a series of point-to-point messages. <b>All</b> the processes of the communicator call the same function. The <b>root</b> (often process 0, the master) has a special role.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Function</th><th>French name in the lab</th><th>What it does</th></tr></thead><tbody>
<tr><td><b>MPI_Bcast</b></td><td>Diffusion générale</td><td>The root sends the <b>same</b> data to everybody</td></tr>
<tr><td><b>MPI_Scatter</b></td><td>Diffusion sélective, distribution</td><td>The root cuts an array and gives <b>one part</b> to each process</td></tr>
<tr><td><b>MPI_Gather</b></td><td>Rassemblement</td><td>The root <b>collects</b> one part from each process and builds the array</td></tr>
<tr><td><b>MPI_Reduce</b></td><td>Réduction</td><td>The values of all the processes become <b>one</b> value at the root: sum, maximum, minimum</td></tr>
</tbody></table></div>
<pre><code>MPI_Bcast  (data, count, type, root, comm);
MPI_Scatter(all, count, type,  part, count, type,  root, comm);
MPI_Gather (part, count, type,  all, count, type,  root, comm);
MPI_Reduce (&amp;mine, &amp;result, count, type, operation, root, comm);</code></pre>
<p>In <code>MPI_Scatter</code> and <code>MPI_Gather</code>, <code>count</code> is the size of <b>one part</b>, not of the whole array. This is the most frequent mistake.</p>
<p>Example of the lab: seven processes send their own rank with <code>MPI_SUM</code>. The root gets 0 + 1 + 2 + 3 + 4 + 5 + 6 = <b>21</b>.</p>`
    },
    {
      title: "Scatter, add, reduce: the sum of a vector",
      source: "TP 3, exercises 2 to 4, with the correction",
      html: `
<p>A vector contains 1, 2, … 10. There are 4 processes. Each one adds its part, and the master adds the four results. The second video shows it.</p>
<h4>1. Make the size divisible</h4>
<p>10 cannot be cut into 4 equal parts. The master completes the vector to the next multiple:</p>
<pre><code>if (N % size != 0) N = ((N / size) + 1) * size;    // (10 / 4 + 1) * 4 = 12</code></pre>
<p>The two extra elements are <b>0</b>, because a zero does not change a sum. (In exercise 2, which only shows the parts, they are −1, so that you can see them.)</p>
<h4>2. The calls</h4>
<pre><code>MPI_Bcast(&amp;N, 1, MPI_INT, 0, MPI_COMM_WORLD);       // everybody must know the new N
part = N / size;                                    // 12 / 4 = 3
recvbuf = malloc(part * sizeof(int));

MPI_Scatter(vector, part, MPI_INT, recvbuf, part, MPI_INT, 0, MPI_COMM_WORLD);

for (int i = 0; i &lt; part; i++) local_sum += recvbuf[i];

MPI_Reduce(&amp;local_sum, &amp;global_sum, 1, MPI_INT, MPI_SUM, 0, MPI_COMM_WORLD);
if (rank == 0) printf("Sum = %d\\n", global_sum);</code></pre>
<h4>3. What each process does</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Process</th><th>Its part</th><th>Its sum</th></tr></thead><tbody>
<tr><td>0</td><td>1, 2, 3</td><td>6</td></tr>
<tr><td>1</td><td>4, 5, 6</td><td>15</td></tr>
<tr><td>2</td><td>7, 8, 9</td><td>24</td></tr>
<tr><td>3</td><td>10, 0, 0</td><td>10</td></tr>
<tr><td><b>Reduce</b></td><td></td><td><b>55</b></td></tr>
</tbody></table></div>
<p><b>Why the Bcast?</b> Only the master changed N. Without the broadcast, the others keep N = 10 and calculate a wrong size for their part.</p>
<p>Exercise 4 replaces the last step with <code>MPI_Gather</code>: the master gets the parts back and prints the whole vector.</p>`
    },
    {
      title: "Blocking or non-blocking",
      source: "TP 4, pages 4 to 13, with the correction",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th></th><th>Blocking</th><th>Non-blocking</th></tr></thead><tbody>
<tr><td>Functions</td><td><code>MPI_Send</code>, <code>MPI_Recv</code></td><td><code>MPI_Isend</code>, <code>MPI_Irecv</code></td></tr>
<tr><td>The call returns</td><td>When the data can be used again (Send), or have arrived (Recv)</td><td>At once; the transfer continues in the background</td></tr>
<tr><td>To finish</td><td>Nothing</td><td><code>MPI_Wait</code> waits for the end; <code>MPI_Test</code> only looks, and answers yes or no</td></tr>
<tr><td>Use it for</td><td>Simple exchanges</td><td>Calculating during the transfer, and avoiding deadlocks</td></tr>
</tbody></table></div>
<h4>Small and large messages</h4>
<p>What does <code>MPI_Send</code> wait for? It depends on the size:</p>
<ul>
<li><b>Small message</b>: MPI copies it into an internal buffer, and Send returns at once.</li>
<li><b>Large message</b>: Send waits until the receiver calls Recv.</li>
</ul>
<p>So a program where two processes both <b>send first</b> can work with small messages, and block with large ones.</p>
<h4>The non-blocking version</h4>
<pre><code>int x;
MPI_Request req;
if (rank == 0) {
  x = 10;
  MPI_Isend(&amp;x, 1, MPI_INT, 1, 0, MPI_COMM_WORLD, &amp;req);
  MPI_Wait(&amp;req, MPI_STATUS_IGNORE);
} else if (rank == 1) {
  MPI_Irecv(&amp;x, 1, MPI_INT, 0, 0, MPI_COMM_WORLD, &amp;req);
  /* a long calculation can be here */
  MPI_Wait(&amp;req, MPI_STATUS_IGNORE);
  printf("Received: %d\\n", x);
}</code></pre>
<h4>Two exercises of the lab</h4>
<ul>
<li><b>The code has Isend and Irecv, but no Wait. Is it correct?</b> No, it is not complete. <code>MPI_Wait</code> is missing. The program can end before the transfer, so the data are lost or wrong.</li>
<li><b>Irecv, then a long calculation, then Wait. What is the interest?</b> The communication is not blocking: the process calculates while the message travels. Calculation and communication <b>overlap</b> (recouvrement), and the program is faster.</li>
</ul>`
    },
    {
      title: "The lab test, corrected",
      source: "Test of TP, with its correction",
      html: `
<h4>Part 1: choose the right answer</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Question</th><th>Answer</th></tr></thead><tbody>
<tr><td>MPI is made for shared or distributed memory?</td><td><b>Distributed</b> memory</td></tr>
<tr><td>MPI divides the work between processes or threads?</td><td><b>Processes</b></td></tr>
<tr><td>What identifies a process in the communicator?</td><td>A <b>unique number</b> (the rank)</td></tr>
<tr><td>A message contains only the sender and the receiver.</td><td><b>False</b>: it also has a tag, a communicator, and the data with type and size</td></tr>
<tr><td>MPI gives the tag by default.</td><td><b>False</b>: the programmer chooses it</td></tr>
<tr><td>Point-to-point only uses blocking Send and Recv.</td><td><b>False</b>: also Isend and Irecv</td></tr>
</tbody></table></div>
<h4>Part 2: complete the table</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Function</th><th>Type</th><th>Mode</th><th>Role</th></tr></thead><tbody>
<tr><td><code>MPI_Bcast</code></td><td>Collective</td><td>Blocking</td><td>Sends the same data to all</td></tr>
<tr><td><code>MPI_Scatter</code></td><td>Collective</td><td>Blocking</td><td>Distributes the parts</td></tr>
<tr><td><code>MPI_Gather</code></td><td>Collective</td><td>Blocking</td><td>Collects the parts</td></tr>
<tr><td><code>MPI_Reduce</code></td><td>Collective</td><td>Blocking</td><td>Combines, and sends the result to the root</td></tr>
<tr><td><code>MPI_Send</code></td><td>Point-to-point</td><td>Blocking</td><td>Sends</td></tr>
<tr><td><code>MPI_Recv</code></td><td>Point-to-point</td><td>Blocking</td><td>Receives</td></tr>
<tr><td><code>MPI_Sendrecv</code></td><td>Point-to-point</td><td>Blocking</td><td>Sends and receives in one call</td></tr>
<tr><td><code>MPI_Isend</code></td><td>Point-to-point</td><td><b>Non-blocking</b></td><td>Sends</td></tr>
<tr><td><code>MPI_Irecv</code></td><td>Point-to-point</td><td><b>Non-blocking</b></td><td>Receives</td></tr>
<tr><td><code>MPI_Wait</code></td><td>Point-to-point</td><td>Blocking</td><td>Waits for the end of a transfer</td></tr>
<tr><td><code>MPI_Test</code></td><td>Point-to-point</td><td><b>Non-blocking</b></td><td>Checks if a transfer is finished, without waiting</td></tr>
</tbody></table></div>
<p>A help: the <b>I</b> of Isend and Irecv means <i>immediate</i>.</p>
<h4>Part 3: a sum in parallel</h4>
<p>Each process adds 25 numbers, and process 0 prints the total:</p>
<pre><code>int part = 0, total = 0;
for (int i = rank * 25 + 1; i &lt;= (rank + 1) * 25; i++)
  part += i;
MPI_Reduce(&amp;part, &amp;total, 1, MPI_INT, MPI_SUM, 0, MPI_COMM_WORLD);
if (rank == 0) printf("Total = %d\\n", total);</code></pre>
<p>With 4 processes, this is the sum from 1 to 100: 325 + 950 + 1575 + 2200 = <b>5050</b>.</p>`
    },
    {
      title: "Three more exercises",
      source: "TP 2, exercises 5 to 7. The lab gives no correction: the code is ours",
      html: `
<h4>Exercise 5: send the 10th random value</h4>
<pre><code>if (rank == 0) {
  int v = 0;
  for (int i = 0; i &lt; 10; i++) v = rand() % 100;    // keep the 10th
  MPI_Send(&amp;v, 1, MPI_INT, 1, 0, MPI_COMM_WORLD);
} else if (rank == 1) {
  int v;
  MPI_Recv(&amp;v, 1, MPI_INT, 0, 0, MPI_COMM_WORLD, MPI_STATUS_IGNORE);
  printf("The 10th value is %d\\n", v);
}</code></pre>
<h4>Exercises 6 and 7: the sum of the prime numbers below 99,999</h4>
<p>First without MPI, then in parallel, and compare the times.</p>
<pre><code>int is_prime(int x) {
  if (x &lt; 2) return 0;
  for (int d = 2; d * d &lt;= x; d++) if (x % d == 0) return 0;
  return 1;
}

double start = MPI_Wtime();                          // a clock, in seconds
int mine = 0, total = 0;
for (int i = 2 + rank; i &lt; 99999; i += size)         // my share of the numbers
  if (is_prime(i)) mine += i;
MPI_Reduce(&amp;mine, &amp;total, 1, MPI_INT, MPI_SUM, 0, MPI_COMM_WORLD);
if (rank == 0) printf("Sum = %d in %f s\\n", total, MPI_Wtime() - start);</code></pre>
<p>The result must be <b>454,396,537</b>, with any number of processes. If it changes, a number is counted twice or forgotten.</p>
<p><b>Why <code>i += size</code> and not four blocks?</b> A large number needs more tests than a small one. With blocks, the last process gets all the hard work, and the others wait for it. Here everybody gets small and large numbers. (With 4 processes, two of them only get even numbers, which are fast; the balance is better with an odd number of processes.)</p>
<p>The speed-up is the time with one process divided by the time with p processes, as in the chapter on performance.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>The environment</h3><table><tbody>
<tr><td>SPMD</td><td>the same program in every process, private variables</td></tr>
<tr><td>Communicator</td><td>group of processes; MPI_COMM_WORLD = all</td></tr>
<tr><td>Rank</td><td>unique number, 0 to size − 1</td></tr>
<tr><td>Run</td><td>mpicc, then mpirun -np 4</td></tr>
<tr><td>Always</td><td>Init, Comm_rank, Comm_size, Finalize</td></tr></tbody></table></div>
<div><h3>Point-to-point</h3><table><tbody>
<tr><td>Message</td><td>envelope (ranks, communicator, tag) + body (data, type, size)</td></tr>
<tr><td>Conditions</td><td>same tag, matching ranks; else deadlock</td></tr>
<tr><td>Ring</td><td>next = (rank + 1) % size; one process sends first</td></tr></tbody></table></div>
<div><h3>Collective (all blocking)</h3><ul>
<li>Bcast: the same data to all. Scatter: one part to each.</li>
<li>Gather: collects the parts. Reduce: one value (sum, max, min) at the root.</li>
<li>count = size of one part. Complete N to a multiple of size: ((N / size) + 1) * size.</li></ul></div>
<div><h3>Blocking or not</h3><ul>
<li>Send, Recv, Sendrecv, Wait: blocking. Isend, Irecv, Test: non-blocking.</li>
<li>Isend or Irecv always needs a Wait (or Test) at the end.</li>
<li>Small message: buffer, Send returns at once. Large message: Send waits for Recv.</li></ul></div>`,

  quiz: [
    { q: "What does the communicator MPI_COMM_WORLD contain?", points: 1,
      options: ["Only the master process", "All the active processes of the program", "All the computers of the network", "The messages that wait for a receiver"], answer: [1],
      why: "A communicator is a group of processes that can talk together. MPI_COMM_WORLD is the default one, with all of them." },
    { q: "Which function gives the number of the process that calls it?", points: 1,
      options: ["MPI_Comm_size", "MPI_Comm_rank", "MPI_Init", "MPI_Get_processor_name"], answer: [1],
      why: "The rank is the unique number, from 0 to size − 1. MPI_Comm_size gives how many processes there are." },
    { q: "What does the command “mpirun -np 4 result” do?", points: 1,
      options: ["It compiles four files into one program", "It starts four processes of the same program", "It runs the program four times, one after the other", "It starts one process with four threads"], answer: [1],
      why: "This is the SPMD model: the same program runs in every process, and the rank decides who does what." },
    { q: "Who chooses the tag of a message?", points: 1,
      options: ["MPI, by default", "The programmer", "The process that receives", "The operating system"], answer: [1],
      why: "The tag is a number that the programmer chooses to separate several messages between the same processes. This was a question of the lab test." },
    { q: "Process 0 wants to give the same value of N to all the processes. Which function does it use?", points: 1,
      options: ["MPI_Bcast", "MPI_Scatter", "MPI_Gather", "MPI_Reduce"], answer: [0],
      why: "Bcast sends the same data to everybody. Scatter gives a different part to each process." },
    { q: "Which function cuts an array and gives one part to each process?", points: 1,
      options: ["MPI_Bcast", "MPI_Gather", "MPI_Scatter", "MPI_Sendrecv"], answer: [2],
      why: "Scatter distributes the parts. Gather does the opposite: it collects them at the root." },
    { q: "Which function returns at once, before the end of the transfer?", points: 1,
      options: ["MPI_Send", "MPI_Isend", "MPI_Wait", "MPI_Reduce"], answer: [1],
      why: "The I means immediate. You must call MPI_Wait (or MPI_Test) later, before you use the data again." },
    { q: "What does MPI_Reduce with MPI_SUM do?", points: 1,
      options: ["It makes the messages smaller before they are sent", "It adds the values of all the processes and gives the result to the root", "It reduces the number of processes at the end", "It adds the elements of the array of the root only"], answer: [1],
      why: "Each process gives its value, for example its partial sum. The root receives one result." },
    { q: "Process 4 calls MPI_Recv and waits for process 2, but process 1 sends the message. What happens?", points: 2,
      options: ["Process 4 receives the message, because the tag is the same", "Process 4 waits forever: a deadlock", "MPI sends the message to process 2 first", "The program ends with the value 0"], answer: [1],
      why: "The ranks must match. Process 4 waits for a message that will never arrive." },
    { q: "Which of these functions are collective?", points: 2,
      options: ["MPI_Bcast", "MPI_Gather", "MPI_Reduce", "MPI_Sendrecv"], answer: [0, 1, 2],
      why: "MPI_Sendrecv sends and receives in one call, but only between two partners: it is point-to-point." },
    { q: "A vector has 10 elements and there are 4 processes. The master completes the vector for MPI_Scatter. How many elements does it have then, and how many does each process get?", points: 2,
      options: ["12 elements, 3 for each", "10 elements, 2 for each", "16 elements, 4 for each", "14 elements, 3 for each"], answer: [0],
      why: "((10 / 4) + 1) × 4 = (2 + 1) × 4 = 12, the next multiple of 4. Each process gets 12 / 4 = 3 elements." },
    { q: "In the ring of 6 processes, next = (rank + 1) % size. To whom does process 5 send the token?", points: 2,
      options: ["To process 6", "To process 0", "To process 4", "To process 1"], answer: [1],
      why: "(5 + 1) % 6 = 0. The modulo closes the ring; process 6 does not exist." },
    { q: "A program calls MPI_Isend and MPI_Irecv, then MPI_Finalize. What is missing, and what is the risk?", points: 2,
      options: ["MPI_Wait: the program can end before the transfer, and the data can be lost", "MPI_Bcast: the other processes do not know that a message was sent", "MPI_Comm_size: the number of processes is not known", "Nothing is missing: Isend and Irecv always finish before Finalize"], answer: [0],
      why: "This is exercise 2 of the lab. A non-blocking call only starts the transfer. MPI_Wait guarantees its end." },
    { q: "Four processes calculate the sum from 1 to 100, with 25 numbers each: i from rank × 25 + 1 to (rank + 1) × 25. What does process 1 calculate?", points: 2,
      options: ["1 + … + 25 = 325", "26 + … + 50 = 950", "25 + … + 49 = 925", "51 + … + 75 = 1575"], answer: [1],
      why: "1 × 25 + 1 = 26 and 2 × 25 = 50. The partial sums are 325, 950, 1575 and 2200; MPI_Reduce gives 5050." }
  ]
});
