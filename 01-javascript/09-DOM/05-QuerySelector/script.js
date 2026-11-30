
// Selecting an element by ID
let heading = document.querySelector("#heading");

console.log(heading);

// Selecting the first paragraph with class info
let firstPara = document.querySelector(".info");

console.log(firstPara);

// Selecting all paragraphs with class info
let allPara = document.querySelectorAll(".info");

console.log(allPara);

// Changing the content of all selected paragraphs
allPara.forEach(function(para) {
    para.style.color = "blue";
});

// Selecting an element using its tag name
let button = document.querySelector("button");

console.log(button);

// Selecting an element inside another element
let containerPara = document.querySelector(".container p");

console.log(containerPara);

// Adding a click event
button.addEventListener("click", function() {
    heading.innerText = "You clicked the button!";
});
