const enterBtn = document.getElementById("enter");
const input = document.getElementById("userInput");
const ul = document.querySelector("ul");

const items = document.querySelectorAll("li");
// console.log(enterBtn, input, ul, item);

function inputLength() {
    return input.value.length;
}

console.log(items.length);

function createListElement() {
    const li = document.createElement("li");

    li.appendChild(document.createTextNode(input.value));
    ul.appendChild(li);
    input.value = "";

    function crossOut() {
        li.classList.toggle("done");
    }
    li.addEventListener("click", crossOut);

      // Create Delete Button 
const deleteBtn = document.createElement("button");
deleteBtn.appendChild(document.createTextNode("X"));
li.appendChild(deleteBtn);

deleteBtn.addEventListener("click", deleteListItem);
function deleteListItem() {
    li.classList.add("delete");
    setTimeout(function () {
        li.style.display = "none";
    }, 500);
  }
}
// createListElement();

function addListAfterClick() {
    if (inputLength() > 0) {
        createListElement();
    }
}

// Add item on lick btn 
// enterBtn.addEventListener("click", addListAfterClick);
enterBtn.onclick = () => addListAfterClick();

// Add item usingenter key

input.addEventListener("keypress", () => {
    if (inputLength() > 0 && event.which === 13) {
        createListElement();
    }
});

// console.log(object)