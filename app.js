const input = document.querySelector(".input");
const addButton = document.querySelector(".add");
const notesContainer = document.querySelector(".notescontainer");
const colorSelect = document.querySelector(".select");
const filterButtons = document.querySelectorAll(".filter button");

const noteColors = {
    yellow: "#fff475",
    pink: "#f8bbd0",
    blue: "#aecbfa",
    green: "#ccff90"
};

addButton.addEventListener("click", () => {
    const text = input.value.trim();

    if (text === "") {
        // alert("Please enter the Notes");
        return;
    }

    const note = document.createElement("div");
    const delbtn = document.createElement("button");
    const selectedColor = colorSelect.value;
    note.classList.add("note");
    delbtn.classList.add("del");
    note.dataset.color = selectedColor;
    note.style.backgroundColor = noteColors[selectedColor];
    note.textContent = text;
    delbtn.textContent = "X";
    note.prepend(delbtn)
    notesContainer.prepend(note);
    // notesContainer.prepend(delbtn)
    input.value = "";
    delbtn.addEventListener("click", () => {
    note.remove();
});
});


filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const filter = button.className;

        document.querySelectorAll(".note").forEach((note) => {
            note.hidden = filter !== "all" && note.dataset.color !== filter;
        });
    });
});
