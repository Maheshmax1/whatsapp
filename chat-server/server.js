const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: 3000 });

let users = {};

wss.on("connection", (ws) => {
    ws.on("message", (data) => {
        const msg = JSON.parse(data);

        if (msg.type === "join") {
            users[msg.user] = ws;
            console.log(msg.user + " joined");
        }

        if (msg.type === "message") {
            const receiver = users[msg.to];
            if (receiver) {
                receiver.send(JSON.stringify(msg));
            }
        }
    });
});

console.log("Server running on ws://localhost:3000");
