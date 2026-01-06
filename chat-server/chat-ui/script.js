let username = prompt("Enter your name");
document.getElementById("user").innerText = username;

const socket = new WebSocket("ws://localhost:3000");

socket.onopen = () => {
    socket.send(JSON.stringify({
        type: "join",
        user: username
    }));
};

socket.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    let li = document.createElement("li");
    li.innerText = msg.from + ": " + msg.text;
    document.getElementById("chat").appendChild(li);
};

function send() {
    let to = document.getElementById("to").value;
    let text = document.getElementById("msg").value;

    socket.send(JSON.stringify({
        type: "message",
        from: username,
        to: to,
        text: text
    }));
}
