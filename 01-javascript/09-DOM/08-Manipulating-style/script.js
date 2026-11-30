
// Selecting elements
let heading = document.querySelector("#heading");
let box = document.querySelector("#box");
let message = document.querySelector("#message");

let changeBtn = document.querySelector("#changeBtn");
let resetBtn = document.querySelector("#resetBtn");

// Changing heading style
heading.style.color = "blue";
heading.style.textAlign = "center";
heading.style.fontSize = "32px";

// Styling the box
box.style.backgroundColor = "lightyellow";
box.style.border = "2px solid black";
box.style.padding = "20px";
box.style.width = "250px";
box.style.margin = "20px 0";

// Changing paragraph style
message.style.color = "green";
message.style.fontWeight = "bold";

// Changing styles on button click
changeBtn.addEventListener("click", function() {
    box.style.backgroundColor = "lightblue";
    box.style.borderRadius = "10px";
    heading.style.color = "red";
});

// Resetting styles
resetBtn.addEventListener("click", function() {
    box.style.backgroundColor = "lightyellow";
    box.style.borderRadius = "0";
    heading.style.color = "blue";
});
