
// Selecting elements
let list = document.querySelector("#list");

let removeBtn = document.querySelector("#removeBtn");
let removeLast = document.querySelector("#removeLast");
let removeAll = document.querySelector("#removeAll");

// Removing a particular element
removeBtn.addEventListener("click", function() {
    let css = document.querySelector("#css");

    if (css) {
        css.remove();
    }
});

// Removing the last child
removeLast.addEventListener("click", function() {
    let lastItem = list.lastElementChild;

    if (lastItem) {
        list.removeChild(lastItem);
    }
});

// Removing all child elements
removeAll.addEventListener("click", function() {
    list.innerHTML = "";
});
