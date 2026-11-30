
// Selecting elements
let box = document.querySelector("#box");

let addBtn = document.querySelector("#addBtn");
let removeBtn = document.querySelector("#removeBtn");
let toggleBtn = document.querySelector("#toggleBtn");
let checkBtn = document.querySelector("#checkBtn");
let replaceBtn = document.querySelector("#replaceBtn");

// add() - adding a class
addBtn.addEventListener("click", function() {
    box.classList.add("active");
});

// remove() - removing a class
removeBtn.addEventListener("click", function() {
    box.classList.remove("active");
});

// toggle() - adding or removing a class
toggleBtn.addEventListener("click", function() {
    box.classList.toggle("highlight");
});

// contains() - checking whether a class exists
checkBtn.addEventListener("click", function() {
    let result = box.classList.contains("active");

    console.log("Active class exists:", result);
});

// replace() - replacing one class with another
replaceBtn.addEventListener("click", function() {
    if (box.classList.contains("active")) {
        box.classList.replace("active", "dark");
    } else {
        box.classList.add("active");
    }
});
