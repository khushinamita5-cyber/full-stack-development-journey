
// Selecting elements
let heading = document.querySelector("#heading");
let box = document.querySelector("#box");
let message = document.querySelector("#message");
let details = document.querySelector("#details");

// Using innerText
heading.innerText = "Welcome to JavaScript";

// Using textContent
message.textContent = "This message was changed using JavaScript";

// Using innerHTML
box.innerHTML = "<h2>New Heading</h2><p>New paragraph added</p>";

// Adding multiple HTML elements
details.innerHTML = `
    <h3>My Learning Journey</h3>
    <p>I am learning DOM manipulation.</p>
    <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
    </ul>
`;

// Reading the content
console.log(heading.innerText);
console.log(message.textContent);
console.log(details.innerHTML);
