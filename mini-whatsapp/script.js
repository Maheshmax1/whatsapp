// Chat between Ravi & Kumar
let chat = [];

// Load from localStorage
let saved = localStorage.getItem("chat");
if (saved) {
    chat = JSON.parse(saved);
}

// Default user
let currentUser = "Ravi";
document.getElementById("currentUserText").innerText = currentUser;

// Switch user
function switchUser(user) {
    currentUser = user;
    document.getElementById("currentUserText").innerText = currentUser;
    renderMessages();
}

// Send message
function sendMessage() {
    let input = document.getElementById("msg");
    let text = input.value.trim();

    if (text === "") return;

    chat.push({
        sender: currentUser,
        text: text
    });

    localStorage.setItem("chat", JSON.stringify(chat));

    input.value = "";
    renderMessages();
}

// Render messages for BOTH users
function renderMessages() {
    let box = document.getElementById("messages");
    box.innerHTML = "";

    chat.forEach(m => {
        let div = document.createElement("div");
        div.classList.add("msg");

        if (m.sender === currentUser) {
            div.classList.add("me");
        } else {
            div.classList.add("other");
        }

        div.innerText = m.sender + ": " + m.text;
        box.appendChild(div);
    });

    box.scrollTop = box.scrollHeight;
}

// Initial render
renderMessages();
