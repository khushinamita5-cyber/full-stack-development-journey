
// Selecting elements
let photo = document.querySelector("#photo");
let link = document.querySelector("#link");
let input = document.querySelector("#username");
let button = document.querySelector("#btn");

// getAttribute() - getting attribute values
console.log(photo.getAttribute("src"));
console.log(link.getAttribute("href"));
console.log(input.getAttribute("placeholder"));

// setAttribute() - changing attributes
photo.setAttribute("alt", "A sample placeholder image");

link.setAttribute("href", "https://leetcode.com");
link.setAttribute("target", "_blank");

input.setAttribute("placeholder", "Enter your username");

// hasAttribute() - checking an attribute
console.log(button.hasAttribute("disabled"));
console.log(photo.hasAttribute("alt"));

// removeAttribute() - removing an attribute
button.removeAttribute("disabled");
photo.removeAttribute("width");

// Changing an ID
input.setAttribute("id", "userInput");

console.log(input.getAttribute("id"));
