
// Selecting the list
let list = document.querySelector("#list");
let css = document.querySelector("#css");

// Creating a new element
let newItem = document.createElement("li");

// Adding content
newItem.innerText = "React";

// Adding the element at the end
list.appendChild(newItem);

// Creating another element
let newItem2 = document.createElement("li");
newItem2.innerText = "Node.js";

// Adding it at the beginning
list.prepend(newItem2);

// Creating a heading
let heading = document.createElement("h2");
heading.innerText = "My Web Development Journey";

// Adding heading before the list
list.before(heading);

// Creating a paragraph
let para = document.createElement("p");
para.innerText = "Currently learning frontend development.";

// Adding paragraph after the list
list.after(para);

// Creating an element and adding multiple classes
let note = document.createElement("p");
note.innerText = "Keep learning and practicing!";
note.classList.add("note");
note.style.color = "green";

// Adding the note to the body
document.body.append(note);

// Checking the updated list
console.log(list.children);
