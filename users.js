document.addEventListener('DOMContentLoaded', () => {
    // Select all 'Edit' buttons
    const editButtons = document.querySelectorAll('.edit-btn');

    editButtons.forEach(button => {
        button.addEventListener('click', () => {
            const card = button.closest('.activity-card');
            toggleEditMode(card, true);
        });
    });

    // Select all 'Save' buttons
    const saveButtons = document.querySelectorAll('.save-btn');

    saveButtons.forEach(button => {
        button.addEventListener('click', () => {
            const card = button.closest('.activity-card');
            toggleEditMode(card, false);
        });
    });
});

/**
 * Toggles the edit mode for a user card.
 * @param {HTMLElement} card - The user card element.
 * @param {boolean} isEditing - True to switch to edit mode, false to switch to display mode.
 */
function toggleEditMode(card, isEditing) {
    const titleElement = card.querySelector('.title');
    const descElement = card.querySelector('.desc');
    const editBtn = card.querySelector('.edit-btn');
    const saveBtn = card.querySelector('.save-btn');

    if (isEditing) {
        // --- SWITCH TO EDIT MODE ---

        // 1. Add 'editing' class to hide static text via CSS
        card.classList.add('editing');

        // 2. Get current values
        const currentTitle = titleElement.textContent;
        const currentDesc = descElement.textContent;

        // 3. Create input fields and insert them
        const titleInput = document.createElement('input');
        titleInput.type = 'text';
        titleInput.value = currentTitle;
        titleInput.classList.add('title-input');

        const descInput = document.createElement('input');
        descInput.type = 'text';
        // Simple logic to extract email from "Email: example@email.com"
        const emailValue = currentDesc.startsWith('Email: ') ? currentDesc.substring(7) : currentDesc;
        descInput.value = emailValue;
        descInput.classList.add('desc-input');

        // Insert inputs before buttons
        editBtn.before(descInput);
        editBtn.before(titleInput);

        // 4. Toggle button visibility
        editBtn.style.display = 'none';
        saveBtn.style.display = 'inline-block';

    } else {
        // --- SWITCH TO DISPLAY MODE (Save) ---

        const titleInput = card.querySelector('.title-input');
        const descInput = card.querySelector('.desc-input');

        if (titleInput && descInput) {
            // 1. Update static text elements with new values
            titleElement.textContent = titleInput.value;
            // Prepend "Email: " back to the description/email
            descElement.textContent = `Email: ${descInput.value}`;

            // 2. Remove the input fields
            titleInput.remove();
            descInput.remove();
        }
        
        // 3. Remove 'editing' class to show static text via CSS
        card.classList.remove('editing');

        // 4. Toggle button visibility
        editBtn.style.display = 'inline-block';
        saveBtn.style.display = 'none';
    }
}

document.querySelectorAll(".edit-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Edit feature coming soon!");
    });
});