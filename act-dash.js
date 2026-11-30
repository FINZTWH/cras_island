document.querySelectorAll(".edit-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Edit feature coming soon!");
    });
});


document.querySelectorAll(".activity-card").forEach(card => {
    const editBtn = card.querySelector(".edit-btn");
    const saveBtn = card.querySelector(".save-btn");
    const title = card.querySelector(".title");
    const desc = card.querySelector(".desc");

    editBtn.addEventListener("click", () => {
        // Turn text into editable inputs
        const titleText = title.innerText;
        const descText = desc.innerText;

        title.innerHTML = `<input type="text" class="edit-input" value="${titleText}">`;
        desc.innerHTML = `<textarea class="edit-input">${descText}</textarea>`;

        editBtn.style.display = "none";
        saveBtn.style.display = "inline-block";
    });

    saveBtn.addEventListener("click", () => {
        // Save updated values
        const newTitle = card.querySelector("input").value;
        const newDesc = card.querySelector("textarea").value;

        title.innerHTML = newTitle;
        desc.innerHTML = newDesc;

        saveBtn.style.display = "none";
        editBtn.style.display = "inline-block";
    });
});
