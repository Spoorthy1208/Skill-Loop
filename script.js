// Get the skill form
const skillForm = document.getElementById("skillForm");

// Listen for form submission
skillForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get student information
    const studentName =
        document.getElementById("studentName").value;

    const skillName =
        document.getElementById("skillName").value;

    const category =
        document.getElementById("category").value;

    const description =
        document.getElementById("description").value;

    // Create a skill object
    const newSkill = {
        student: studentName,
        name: skillName,
        category: category,
        description: description
    };

    // Get existing skills from browser storage
    let skills = JSON.parse(
        localStorage.getItem("skills")
    ) || [];

    // Add the new skill
    skills.push(newSkill);

    // Save skills in browser storage
    localStorage.setItem(
        "skills",
        JSON.stringify(skills)
    );

    // Show success message
    alert("Your skill has been submitted successfully!");

       // Clear the form
    skillForm.reset();

    // Display updated skills
    displaySkills();

});

// Function to display submitted skills
let currentChatStudent = "";
function displaySkills() {

    const skillList = document.getElementById("skillList");

    const searchInput = document.getElementById("searchInput");

    const searchText = searchInput.value.toLowerCase().trim();

    const skills = JSON.parse(
        localStorage.getItem("skills")
    ) || [];

// Update Student Dashboard

const totalSkills = document.getElementById("totalSkills");
const dashboardList = document.getElementById("dashboardSkillList");

if (totalSkills && dashboardList) {
    totalSkills.textContent = skills.length;

    dashboardList.innerHTML = "";

    if (skills.length === 0) {
        dashboardList.textContent = "You haven't shared any skills yet.";
    } else {
        skills.forEach(function(skill) {
            const card = document.createElement("div");
            card.className = "skill-card";

            const heading = document.createElement("h3");
            heading.textContent = skill.name;

            const description = document.createElement("p");
            description.textContent = skill.description;

            const category = document.createElement("p");
            category.textContent = "Category: " + skill.category;

            card.appendChild(heading);
            card.appendChild(description);
            card.appendChild(category);

            dashboardList.appendChild(card);
        });
    }
}

// Display Incoming Connection Requests

const incomingRequests = document.getElementById("incomingRequests");

if (incomingRequests) {
    const requests = JSON.parse(
        localStorage.getItem("connectionRequests")
    ) || [];

    incomingRequests.innerHTML = "";

    if (requests.length === 0) {
        incomingRequests.textContent = "No new connection requests.";
    } else {
        requests.forEach(function(request, index) {

            const requestCard = document.createElement("div");
            requestCard.className = "skill-card";

            const name = document.createElement("h3");
            name.textContent = request.requester;

            const skill = document.createElement("p");
            skill.textContent = "Interested in: " + request.skillName;

            const status = document.createElement("p");
            status.textContent = "Status: " + request.status;

            requestCard.appendChild(name);
            requestCard.appendChild(skill);
            requestCard.appendChild(status);

            if (request.status === "Pending") {
                const acceptButton = document.createElement("button");
                acceptButton.textContent = "Accept";

                acceptButton.addEventListener("click", function() {
                    requests[index].status = "Accepted";
                    localStorage.setItem(
                        "connectionRequests",
                        JSON.stringify(requests)
                    );
                    displaySkills();
                });

                const rejectButton = document.createElement("button");
                rejectButton.textContent = "Reject";

                rejectButton.addEventListener("click", function() {
                    requests[index].status = "Rejected";
                    localStorage.setItem(
                        "connectionRequests",
                        JSON.stringify(requests)
                    );
                    displaySkills();
                });

                requestCard.appendChild(acceptButton);
                requestCard.appendChild(rejectButton);
            }

            incomingRequests.appendChild(requestCard);
        });
    }
}
// Display My Connections
// Update Total Connections Count

const totalConnections = document.getElementById("totalConnections");

if (totalConnections) {

    const allConnections = JSON.parse(
        localStorage.getItem("connectionRequests")
    ) || [];

    const acceptedCount = allConnections.filter(function(request) {
        return request.status === "Accepted";
    }).length;

    totalConnections.textContent = acceptedCount;

}

const myConnections = document.getElementById("myConnections");

if (myConnections) {

    const allRequests = JSON.parse(
        localStorage.getItem("connectionRequests")
    ) || [];

    const acceptedConnections = allRequests.filter(function(request) {
        return request.status === "Accepted";
    });

    myConnections.innerHTML = "";

    if (acceptedConnections.length === 0) {

        myConnections.textContent =
            "You haven't connected with anyone yet.";

    } else {

        acceptedConnections.forEach(function(connection) {

            const connectionCard = document.createElement("div");
            connectionCard.className = "skill-card";

            const studentName = document.createElement("h3");
            studentName.textContent = connection.requester;

            const skillName = document.createElement("p");
            skillName.textContent =
                "Interested in: " + connection.skillName;

            const status = document.createElement("p");
            status.textContent = "Connected";

            connectionCard.appendChild(studentName);
            connectionCard.appendChild(skillName);
            connectionCard.appendChild(status);

            myConnections.appendChild(connectionCard);
        });
    }
}
// Display Chat List

const chatList = document.getElementById("chatList");

if (chatList) {

    const allRequests = JSON.parse(
        localStorage.getItem("connectionRequests")
    ) || [];

    const acceptedConnections = allRequests.filter(function(request) {
        return request.status === "Accepted";
    });

    chatList.innerHTML = "";

    if (acceptedConnections.length === 0) {

        chatList.textContent = "No connections available for chatting.";

    } else {

        acceptedConnections.forEach(function(connection) {

            const chatButton = document.createElement("button");

            chatButton.textContent = "Chat with " + connection.requester;

chatButton.addEventListener("click", function() {
    currentChatStudent = connection.requester;

    document.getElementById("chatWith").textContent =
        "Chat with " + connection.requester;

    const messages = document.getElementById("messages");

const savedMessages = JSON.parse(
    localStorage.getItem("chat_" + currentChatStudent)
) || [];

messages.innerHTML = "";

savedMessages.forEach(function(messageData) {

    const message = document.createElement("p");

    if (typeof messageData === "string") {
        message.textContent = messageData;
    } else {

    message.textContent =
        messageData.text + " (" + messageData.time + ")";

    if (messageData.type === "received") {
        message.classList.add("received");
    }

}

    messages.appendChild(message);

});

});

chatList.appendChild(chatButton);

        });
    }
    // Send Chat Messages

const sendMessageBtn = document.getElementById("sendMessageBtn");

if (sendMessageBtn) {

    sendMessageBtn.addEventListener("click", function() {

        const messageInput = document.getElementById("messageInput");
        const messages = document.getElementById("messages");

        const messageText = messageInput.value.trim();

        if (messageText === "") {
            alert("Please type a message!");
            return;
        }
        if (currentChatStudent === "") {
    alert("Please select a student first!");
    return;
}

const savedMessages = JSON.parse(
    localStorage.getItem("chat_" + currentChatStudent)
) || [];

const time = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
});

savedMessages.push({
    text: "You: " + messageText,
    time: time,
    type: "sent"
});

localStorage.setItem(
    "chat_" + currentChatStudent,
    JSON.stringify(savedMessages)
);

       const message = document.createElement("p");

message.textContent =
    "You: " + messageText + " (" + time + ")";

messages.appendChild(message);

        messageInput.value = "";

    });

}
}


    // Filter skills based on search
    const filteredSkills = skills.filter(function(skill) {

        return (
            skill.name.toLowerCase().includes(searchText) ||
            skill.category.toLowerCase().includes(searchText)
        );

    });

    skillList.innerHTML = "";

    if (filteredSkills.length === 0) {

        skillList.innerHTML = "<p>No skills found. Try another search!</p>";

        return;
    }

    filteredSkills.forEach(function(skill) {

        const card = document.createElement("div");

        card.className = "skill-card";

        const heading = document.createElement("h3");
        heading.textContent = skill.name;

        const description = document.createElement("p");
        description.textContent = skill.description;

        const category = document.createElement("p");
        category.textContent = "Category: " + skill.category;

        const student = document.createElement("p");
        student.textContent = "Shared by: " + skill.student;

        card.appendChild(heading);
        card.appendChild(description);
        card.appendChild(category);
        card.appendChild(student);
    
const connectButton = document.createElement("button");
connectButton.textContent = "Connect";
connectButton.className = "connect-btn";

connectButton.addEventListener("click", function() {

    const requesterName = prompt("Enter your name:");

    if (!requesterName || requesterName.trim() === "") {
        return;
    }

    if (requesterName.trim() === skill.student) {
        alert("You cannot send a request to yourself!");
        return;
    }

    const requests = JSON.parse(
        localStorage.getItem("connectionRequests")
    ) || [];

    const alreadySent = requests.some(function(request) {
        return request.requester === requesterName.trim() &&
               request.receiver === skill.student &&
               request.skillName === skill.name;
    });

    if (alreadySent) {
        alert("You have already sent this request!");
        return;
    }

    requests.push({
        requester: requesterName.trim(),
        receiver: skill.student,
        skillName: skill.name,
        status: "Pending"
    });

    localStorage.setItem(
        "connectionRequests",
        JSON.stringify(requests)
    );

    alert("Connection request saved successfully!");
});



card.appendChild(connectButton);

        skillList.appendChild(card);

    });

}
// Search skills while typing
document.getElementById("searchInput")
    .addEventListener("input", displaySkills);

displaySkills();

// Student Registration

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim();
        const department = document.getElementById("registerDepartment").value.trim();

        const registrations = JSON.parse(
            localStorage.getItem("registrations")
        ) || [];

        const alreadyRegistered = registrations.some(function(student) {
            return student.email.toLowerCase() === email.toLowerCase();
        });

        if (alreadyRegistered) {
            alert("This email has already requested access!");
            return;
        }

        registrations.push({
            name: name,
            email: email,
            department: department,
            status: "Pending"
        });

        localStorage.setItem(
            "registrations",
            JSON.stringify(registrations)
        );

        alert("Your access request has been submitted! Please wait for admin approval.");

        registerForm.reset();

    });

}
// Display Admin Registration Requests

const adminRequests = document.getElementById("adminRequests");

if (adminRequests) {

    const registrations = JSON.parse(
        localStorage.getItem("registrations")
    ) || [];

    adminRequests.innerHTML = "";

    if (registrations.length === 0) {

        adminRequests.textContent = "No registration requests yet.";

    } else {

        registrations.forEach(function(student, index) {

            const requestCard = document.createElement("div");
            requestCard.className = "skill-card";

            const studentName = document.createElement("h3");
            studentName.textContent = student.name;

            const email = document.createElement("p");
            email.textContent = student.email;

            const department = document.createElement("p");
            department.textContent = "Department: " + student.department;

            const status = document.createElement("p");
            status.textContent = "Status: " + student.status;

            requestCard.appendChild(studentName);
            requestCard.appendChild(email);
            requestCard.appendChild(department);
            requestCard.appendChild(status);

if (student.status === "Pending") {

    const approveButton = document.createElement("button");
    approveButton.textContent = "Approve";

    approveButton.addEventListener("click", function() {

        registrations[index].status = "Approved";

        localStorage.setItem(
            "registrations",
            JSON.stringify(registrations)
        );

        status.textContent = "Status: Approved";

        approveButton.remove();
        rejectButton.remove();

        alert(student.name + " has been approved!");

    });

    const rejectButton = document.createElement("button");
    rejectButton.textContent = "Reject";

    rejectButton.addEventListener("click", function() {

        registrations[index].status = "Rejected";

        localStorage.setItem(
            "registrations",
            JSON.stringify(registrations)
        );

        status.textContent = "Status: Rejected";

        approveButton.remove();
        rejectButton.remove();

        alert(student.name + "'s request has been rejected.");

    });

    requestCard.appendChild(approveButton);
    requestCard.appendChild(rejectButton);
}
            adminRequests.appendChild(requestCard);

        });

    }
}
// Student Access Verification

const accessForm = document.getElementById("accessForm");

if (accessForm) {

    accessForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("accessEmail").value.trim();

        const accessMessage = document.getElementById("accessMessage");

        const registrations = JSON.parse(
            localStorage.getItem("registrations")
        ) || [];

        const student = registrations.find(function(student) {
            return student.email.toLowerCase() === email.toLowerCase();
        });

        if (!student) {

            accessMessage.textContent =
                "No registration found. Please register first.";

        } else if (student.status === "Pending") {

            accessMessage.textContent =
                "Your request is pending admin approval.";

        } else if (student.status === "Rejected") {

            accessMessage.textContent =
                "Your access request was rejected.";

        } else if (student.status === "Approved") {

            accessMessage.textContent =
                "Access approved! Welcome to SkillLoop.";

        }

    });

}
// Learning Goals Functionality

const addGoalBtn = document.getElementById("addGoalBtn");

const goalInput = document.getElementById("goalInput");

const goalList = document.getElementById("goalList");

const totalGoals = document.getElementById("totalGoals");

let learningGoals = JSON.parse(
    localStorage.getItem("learningGoals")
) || [];

function displayLearningGoals() {

    goalList.innerHTML = "";

    if (learningGoals.length === 0) {

        goalList.textContent = "No learning goals added yet.";

    } else {

        learningGoals.forEach(function(goal, index) {

    const goalItem = document.createElement("p");

    goalItem.textContent = "🎯 " + goal + " ";

    const removeButton = document.createElement("button");

    removeButton.textContent = "Remove";

    removeButton.addEventListener("click", function() {

        learningGoals.splice(index, 1);

        localStorage.setItem(
            "learningGoals",
            JSON.stringify(learningGoals)
        );

        displayLearningGoals();

    });

    goalItem.appendChild(removeButton);

    goalList.appendChild(goalItem);

});

    }

    totalGoals.textContent = learningGoals.length;

}

displayLearningGoals();

if (addGoalBtn) {

    addGoalBtn.addEventListener("click", function() {

        const goal = goalInput.value.trim();

        if (goal === "") {
            alert("Please enter a learning goal!");
            return;
        }

        learningGoals.push(goal);

        localStorage.setItem(
            "learningGoals",
            JSON.stringify(learningGoals)
        );

        goalInput.value = "";

        displayLearningGoals();

    });

}