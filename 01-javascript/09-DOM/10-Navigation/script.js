
// Selecting elements
let second = document.querySelector("#second");
let parent = document.querySelector("#parent");
let list = document.querySelector("#subjectList");

// Parent navigation
console.log(second.parentElement);
console.log(list.parentElement);

// Child navigation
console.log(parent.children);
console.log(parent.firstElementChild);
console.log(parent.lastElementChild);

// Accessing a particular child
console.log(list.children[0]);
console.log(list.children[2]);

// Sibling navigation
console.log(second.previousElementSibling);
console.log(second.nextElementSibling);

// Checking the number of children
console.log(list.children.length);

// Accessing all children using a loop
for (let i = 0; i < list.children.length; i++) {
    console.log(list.children[i].innerText);
}
