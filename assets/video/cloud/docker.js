/* Made by video-studio. Do not edit by hand. */
RS.video("cloud/docker", [
 {
  "n": 1,
  "title": "Virtual machine or container?",
  "length": 67,
  "words": [
   "VM"
  ],
  "steps": [
   {
    "t": 7.16,
    "title": "The same server below",
    "text": "Both start from the same physical server. Now let us build them, one layer after the other."
   },
   {
    "t": 14.22,
    "title": "The virtual machine",
    "text": "The virtual machine needs a hypervisor. On it, a complete operating system. Then the libraries, and finally the application. It is heavy, but it has its own kernel, so the separation is strong."
   },
   {
    "t": 28.91,
    "title": "The container",
    "text": "The container has no operating system of its own. It uses the kernel of the host. It carries only the libraries and the application. It is light, and it starts in a moment."
   },
   {
    "t": 42.49,
    "title": "How is it separated?",
    "text": "Two tools of the Linux kernel separate the containers. Namespaces decide what a container can see. Cgroups decide how much it can use."
   },
   {
    "t": 53.59,
    "title": "Which one?",
    "text": "So, which one? A virtual machine when the separation must be strong, or when you need another system. A container when you want something light, fast, and easy to copy."
   }
  ]
 },
 {
  "n": 2,
  "title": "From an image to a running container",
  "length": 66,
  "steps": [
   {
    "t": 7.31,
    "title": "The command",
    "text": "You type: docker run, and the name of an image, nginx. The option minus p connects a port of your machine to a port of the container."
   },
   {
    "t": 17.27,
    "title": "The image",
    "text": "If the image is not here, Docker downloads it from Docker Hub. An image is a pile of layers that nobody can change. Several images can share the same layers."
   },
   {
    "t": 29.7,
    "title": "The separation",
    "text": "From the image, Docker creates the container. Six namespaces give it its own network, its own processes, its own files. And a cgroup limits what it can use."
   },
   {
    "t": 41.99,
    "title": "The port",
    "text": "The port eighty of the container is private. Our option opened a door: port 8080 of the machine leads to port 80 of the container. Now a visitor can see the page."
   },
   {
    "t": 55.93,
    "title": "What stays?",
    "text": "One last thing. When you delete a container, its own files disappear. What must stay goes into a volume."
   }
  ]
 }
]);
