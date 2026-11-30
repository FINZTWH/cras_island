/********************************************
 * PAGE SWITCHING
 ********************************************/
function showPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(page).classList.add('active');

    document.querySelectorAll('.nav-link').forEach(n => n.classList.remove('active'));
    event.target.classList.add('active');
}

/********************************************
 * DATA STORAGE (You can replace with DB later)
 ********************************************/
let db = {
    activities: [
        { img: "./images/download (1).png", name: "Crās Crystal Beach", desc: "Swim, sunbathe, or play beach sports." },
        { img: "./images/ac30ea3573e9eda08e94e424e90de7c9.jpg", name: "Crās Hidden Cave", desc: "Explore mysterious caves." },
        { img: "./images/8e0fcbc8792c4018a72489275f9d487e.jpg", name: "Crās Green Forest", desc: "Walk serene nature trails." }
    ],

    packages: [
        { name: "Silver Package", price: "$150", desc: "Basic island tour." },
        { name: "Gold Package", price: "$250", desc: "Tour + activities." }
    ],

    users: [
        { name: "John Doe", email: "john@example.com", role: "Customer" },
        { name: "Sarah Petro", email: "sarah@example.com", role: "Admin" }
    ],

    services: [
        { name: "Boat Ride", desc: "Fast boat transfer service." },
        { name: "Photography", desc: "Professional photoshoot." }
    ]
};

let currentSection = "";
let editIndex = null;


/********************************************
 * RENDER TABLES
 ********************************************/
function renderTables() {
    renderActivities();
    renderPackages();
    renderUsers();
    renderServices();
    updateCounters();
}

function updateCounters() {
    document.getElementById("activity-count").textContent = db.activities.length;
    document.getElementById("package-count").textContent = db.packages.length;
    document.getElementById("user-count").textContent = db.users.length;
    document.getElementById("service-count").textContent = db.services.length;
}

/********************************************
 ⭐ ACTIVITIES TABLE
 ********************************************/
function renderActivities() {
    const table = document.getElementById("activity-table-body");
    table.innerHTML = "";

    db.activities.forEach((a, i) => {
        table.innerHTML += `
            <tr>
                <td>${i + 1}</td>
                <td><img src="${a.img}" class="table-img"></td>
                <td>${a.name}</td>
                <td>${a.desc}</td>
                <td>
                    <button onclick="editItem('activities', ${i})" class="edit-btn">Edit</button>
                    <button onclick="deleteItem('activities', ${i})" class="delete-btn">Delete</button>
                </td>
            </tr>
        `;
    });
}

/********************************************
 ⭐ PACKAGES TABLE
 ********************************************/
function renderPackages() {
    const table = document.getElementById("package-table-body");
    table.innerHTML = "";

    db.packages.forEach((p, i) => {
        table.innerHTML += `
            <tr>
                <td>${i + 1}</td>
                <td>${p.name}</td>
                <td>${p.price}</td>
                <td>${p.desc}</td>
                <td>
                    <button onclick="editItem('packages', ${i})" class="edit-btn">Edit</button>
                    <button onclick="deleteItem('packages', ${i})" class="delete-btn">Delete</button>
                </td>
            </tr>
        `;
    });
}

/********************************************
 ⭐ USERS TABLE
 ********************************************/
function renderUsers() {
    const table = document.getElementById("user-table-body");
    table.innerHTML = "";

    db.users.forEach((u, i) => {
        table.innerHTML += `
            <tr>
                <td>${i + 1}</td>
                <td>${u.name}</td>
                <td>${u.email}</td>
                <td>${u.role}</td>
                <td>
                    <button onclick="editItem('users', ${i})" class="edit-btn">Edit</button>
                    <button onclick="deleteItem('users', ${i})" class="delete-btn">Delete</button>
                </td>
            </tr>
        `;
    });
}

/********************************************
 ⭐ SERVICES TABLE
 ********************************************/
function renderServices() {
    const table = document.getElementById("service-table-body");
    table.innerHTML = "";

    db.services.forEach((s, i) => {
        table.innerHTML += `
            <tr>
                <td>${i + 1}</td>
                <td>${s.name}</td>
                <td>${s.desc}</td>
                <td>
                    <button onclick="editItem('services', ${i})" class="edit-btn">Edit</button>
                    <button onclick="deleteItem('services', ${i})" class="delete-btn">Delete</button>
                </td>
            </tr>
        `;
    });
}

/********************************************
 * DELETE ITEM
 ********************************************/
function deleteItem(section, index) {
    if (confirm("Are you sure you want to delete this item?")) {
        db[section].splice(index, 1);
        renderTables();
    }
}

/********************************************
 * OPEN ADD MODAL
 ********************************************/
function openAddModal(section) {
    currentSection = section;
    editIndex = null;

    document.getElementById("modal-title").textContent = "Add New " + section.slice(0, -1);
    document.getElementById("modal-name").value = "";
    document.getElementById("modal-extra").value = "";
    document.getElementById("modal-description").value = "";

    document.getElementById("modal").style.display = "flex";
}

/********************************************
 * OPEN EDIT MODAL
 ********************************************/
function editItem(section, index) {
    currentSection = section;
    editIndex = index;

    const item = db[section][index];

    document.getElementById("modal-title").textContent = "Edit " + section.slice(0, -1);
    document.getElementById("modal-name").value = item.name || "";
    document.getElementById("modal-extra").value = item.price || item.email || "";
    document.getElementById("modal-description").value = item.desc || item.role || "";

    document.getElementById("modal").style.display = "flex";
}

/********************************************
 * SUBMIT MODAL (Add / Edit)
 ********************************************/
function submitModal() {
    const name = document.getElementById("modal-name").value;
    const extra = document.getElementById("modal-extra").value;
    const desc = document.getElementById("modal-description").value;

    if (!name) return alert("Name is required!");

    // Add new
    if (editIndex === null) {
        if (currentSection === "activities") {
            db.activities.push({ img: "./images/default.jpg", name, desc });
        } else if (currentSection === "packages") {
            db.packages.push({ name, price: extra, desc });
        } else if (currentSection === "users") {
            db.users.push({ name, email: extra, role: desc });
        } else if (currentSection === "services") {
            db.services.push({ name, desc });
        }
    }

    // Edit existing
    else {
        const item = db[currentSection][editIndex];
        item.name = name;

        if (currentSection === "packages") item.price = extra;
        if (currentSection === "users") item.email = extra;
        if (currentSection === "users") item.role = desc;

        item.desc = desc;
    }

    closeModal();
    renderTables();
}

/********************************************
 * CLOSE MODAL
 ********************************************/
function closeModal() {
    document.getElementById("modal").style.display = "none";
}

/********************************************
 * INITIALIZE
 ********************************************/
renderTables();
