document.addEventListener('DOMContentLoaded', () => {
    // Select all 'Edit' buttons on the page
    const editButtons = document.querySelectorAll('.edit-btn');

    editButtons.forEach(button => {
        // Attach the click event listener to each 'Edit' button
        button.addEventListener('click', (event) => {
            const card = event.target.closest('.activity-card');
            if (!card) return; // Exit if the card is not found

            const titleElement = card.querySelector('.title');
            const descElement = card.querySelector('.desc');
            const saveButton = card.querySelector('.save-btn');
            const editButton = event.target;

            // 1. Get the current text content
            const currentTitle = titleElement.textContent;
            const currentDesc = descElement.textContent;

            // 2. Replace the <h3> and <p> elements with editable <input> fields
            // For the Title
            const titleInput = document.createElement('input');
            titleInput.type = 'text';
            titleInput.className = 'title-input';
            titleInput.value = currentTitle;
            titleElement.replaceWith(titleInput);
            
            // For the Description (Price)
            const descInput = document.createElement('input');
            descInput.type = 'text';
            descInput.className = 'desc-input';
            descInput.value = currentDesc;
            descElement.replaceWith(descInput);

            // 3. Toggle button visibility
            editButton.style.display = 'none';
            saveButton.style.display = 'inline-block';

            // Now, set up the 'Save' functionality
            saveButton.addEventListener('click', () => {
                // Get the new values from the input fields
                const newTitle = titleInput.value;
                const newDesc = descInput.value;

                // 4. Create new display elements
                const newTitleElement = document.createElement('h3');
                newTitleElement.className = 'title';
                newTitleElement.textContent = newTitle;

                const newDescElement = document.createElement('p');
                newDescElement.className = 'desc';
                newDescElement.textContent = newDesc;

                // 5. Replace the input fields back with display elements
                titleInput.replaceWith(newTitleElement);
                descInput.replaceWith(newDescElement);
                
                // 6. Toggle button visibility back
                saveButton.style.display = 'none';
                editButton.style.display = 'inline-block';

                // Optional: You would typically send the new data to a server here.
                console.log(`Saved Package: ${newTitle}, Price: ${newDesc}`);
                
                // Important: Remove this specific save listener to prevent multiple bindings
                // on subsequent edits.
                const newSaveButton = card.querySelector('.save-btn'); // Re-select the button if needed, or use the original reference
                // A better approach would be to only have one listener on the save button
                // or use event delegation. For simplicity here, we rely on the click not bubbling
                // and the save button being reset.
            }, { once: true }); // Use { once: true } to automatically remove the listener after it runs once
        });
    });
});

document.querySelectorAll(".edit-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Edit feature coming soon!");
    });
});