const overlay = document.querySelector(".overlay");
const popupbox = document.querySelector(".popup-box");
const addbtn = document.getElementById("add-popup-btn");

addbtn.addEventListener("click", function () {
    overlay.style.display = "block";
    popupbox.style.display = "block";
});

const cancel = document.getElementById("cancel");
cancel.addEventListener("click", function (event) {
    event.preventDefault();
    overlay.style.display = "none";
    popupbox.style.display = "none";
});

const container = document.querySelector(".container");
const addbook = document.getElementById("add");
const booktitleinput = document.getElementById("booktitleinput");
const bookauthorinput = document.getElementById("bookauthorinput");
const descriptioninput = document.getElementById("descriptioninput");

addbook.addEventListener("click", function (event) {
    event.preventDefault();

    if (!booktitleinput.value || !bookauthorinput.value || !descriptioninput.value) {
        alert("Please fill all fields");
        return;
    }

    const div = document.createElement("div");
    div.classList.add("book-container");

    div.innerHTML = `
        <h2>${booktitleinput.value}</h2>
        <h5>${bookauthorinput.value}</h5>
        <p>${descriptioninput.value}</p>
        <button class="delete-btn">Delete</button>
    `;

    container.append(div);

    // delete event
    div.querySelector(".delete-btn").addEventListener("click", function () {
        div.remove();
    });

    overlay.style.display = "none";
    popupbox.style.display = "none";

    // clear inputs
    booktitleinput.value = "";
    bookauthorinput.value = "";
    descriptioninput.value = "";
});