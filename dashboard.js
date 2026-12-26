// Current User

let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
    alert("Please login first.");
    window.location.href = "index.html";
}

let users = JSON.parse(localStorage.getItem("users")) || [];

// Welcome Message

document.getElementById("welcomeText").textContent =
    "Welcome, " + currentUser.name + "!";

// Fill Profile Form

document.getElementById("profileName").value = currentUser.name;
document.getElementById("profileEmail").value = currentUser.email;
document.getElementById("profileCity").value = currentUser.city;
document.getElementById("profileSkills").value = currentUser.skills || "";
document.getElementById("profileAbout").value = currentUser.about || "";

// Save Profile

document.getElementById("profileForm")
.addEventListener("submit", function (event) {

    event.preventDefault();

    currentUser.name =
        document.getElementById("profileName").value.trim();

    currentUser.email =
        document.getElementById("profileEmail").value.trim();

    currentUser.city =
        document.getElementById("profileCity").value.trim();

    currentUser.skills =
        document.getElementById("profileSkills").value.trim();

    currentUser.about =
        document.getElementById("profileAbout").value.trim();

    users = users.map(function (user) {
        if (user.id === currentUser.id) {
            return currentUser;
        }
        return user;
    });

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    document.getElementById("welcomeText").textContent =
        "Welcome, " + currentUser.name + "!";

    alert("Profile saved successfully!");

    displayUsers(users);
    displayConnections();
});

// Resume Upload

const resumeFile = document.getElementById("resumeFile");
const resumeMessage = document.getElementById("resumeMessage");

let resumeURL = "resume.pdf";

resumeFile.addEventListener("change", function () {

    const file = resumeFile.files[0];

    if (!file) {
        return;
    }

    resumeURL = URL.createObjectURL(file);

    resumeMessage.textContent =
        "Resume uploaded successfully: " + file.name;
});

// View Resume

document.getElementById("viewResumeBtn")
.addEventListener("click", function () {

    if (!resumeURL) {
        alert("Please upload your resume first.");
        return;
    }

    window.open(resumeURL, "_blank");
});

// Download Resume

document.getElementById("downloadResumeBtn")
.addEventListener("click", function () {

    if (!resumeURL) {
        alert("Please upload your resume first.");
        return;
    }

    const link = document.createElement("a");
    link.href = resumeURL;
    link.download = resumeFile.files[0].name;
    link.click();
});

// Display Users

function displayUsers(userArray) {

    const userList = document.getElementById("userList");
    userList.innerHTML = "";

    const otherUsers = userArray.filter(function (user) {
        return user.id !== currentUser.id;
    });

    if (otherUsers.length === 0) {
        userList.innerHTML =
            "<p>No other users found.</p>";
        return;
    }

    otherUsers.forEach(function (user) {

        const card = document.createElement("div");
        card.className = "user-card";

        const isConnected =
            currentUser.connections.includes(user.id);

        card.innerHTML = `
            <div>
                <h4>${user.name}</h4>
                <p>📍 ${user.city}</p>
                <p>${user.skills || "No skills added"}</p>
            </div>

            <button onclick="connectUser(${user.id})"
                ${isConnected ? "disabled" : ""}>
                ${isConnected ? "Connected" : "Connect"}
            </button>
        `;

        userList.appendChild(card);
    });
}

// Connect User

function connectUser(userId) {

    if (!currentUser.connections.includes(userId)) {
        currentUser.connections.push(userId);
    }

    users = users.map(function (user) {
        if (user.id === currentUser.id) {
            return currentUser;
        }
        return user;
    });

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    alert("Connection added successfully!");

    displayUsers(users);
    displayConnections();
}

// Display My Connections

function displayConnections() {

    const container =
        document.getElementById("myConnections");

    container.innerHTML = "";

    const connectedUsers = users.filter(function (user) {
        return currentUser.connections.includes(user.id);
    });

    if (connectedUsers.length === 0) {
        container.innerHTML =
            "<p>No connections yet.</p>";
        return;
    }

    connectedUsers.forEach(function (user) {

        const card = document.createElement("div");
        card.className = "user-card";

        card.innerHTML = `
            <div>
                <h4>${user.name}</h4>
                <p>📍 ${user.city}</p>
                <p>${user.email}</p>
            </div>
        `;

        container.appendChild(card);
    });
}

// Search Users

document.getElementById("searchBtn")
.addEventListener("click", function () {

    const searchValue =
        document.getElementById("searchUser")
        .value.toLowerCase().trim();

    const filteredUsers = users.filter(function (user) {
        return user.name.toLowerCase().includes(searchValue) ||
               user.city.toLowerCase().includes(searchValue);
    });

    displayUsers(filteredUsers);
});

// Logout

document.getElementById("logoutBtn")
.addEventListener("click", function () {

    localStorage.removeItem("currentUser");

    alert("Logged out successfully!");

    window.location.href = "index.html";
});

// Initial Display

displayUsers(users);
displayConnections();