 document.querySelectorAll(".activity-card").forEach(card => {
    const title = card.querySelector(".title");
    const desc = card.querySelector(".desc");
    const editBtn = card.querySelector(".edit-btn");
    const saveBtn = card.querySelector(".save-btn");

    editBtn.addEventListener("click", () => {
        // Convert title & desc to editable input fields
        const titleText = title.textContent;
        const descText = desc.textContent;

        title.innerHTML = `<input class="editing" value="${titleText}">`;
        desc.innerHTML = `<textarea class="editing" rows="3">${descText}</textarea>`;

        editBtn.style.display = "none";
        saveBtn.style.display = "inline-block";
    });

    saveBtn.addEventListener("click", () => {
        // Save updated values
        const newTitle = card.querySelector("input").value;
        const newDesc = card.querySelector("textarea").value;

        title.textContent = newTitle;
        desc.textContent = newDesc;

        saveBtn.style.display = "none";
        editBtn.style.display = "inline-block";
    });
});


document.querySelectorAll(".edit-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Edit feature coming soon!");
    });
});