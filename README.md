# Real-Time Chat Application 🚀

A modern real-time chat application built using Node.js, Express, and Socket.IO.

Users can join the chat, send messages instantly, and receive live notifications when users join or leave the conversation.

---

# Features

- ⚡ Real-time messaging
- 👥 Live user join notifications
- 🚪 User disconnect notifications
- 🔌 Socket.IO WebSocket communication
- 🎨 Modern responsive UI
- 🕒 Message timestamps
- 👤 Dynamic user avatars
- 📜 Auto-scroll chat window

---

# Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend Runtime |
| Express.js | Server Framework |
| Socket.IO | Real-Time Communication |
| HTML/CSS/JavaScript | Frontend |

---

# Project Structure

```bash
CHAT-APPLICATION/
│
├── nodeServer/
│   ├── node_modules/
│   ├── package-lock.json
│   ├── package.json
│   └── server.js
│
├── index.html
├── script.js
├── style.css
├── package-lock.json
├── package.json
│
├── README.md
└── ARCHITECTURE.md
```

---

# Installation

## 1. Clone Repository

```bash
git clone https://github.com/yourusername/chat-application.git

cd chat-application
```

---

## 2. Install Dependencies

Move into server folder:

```bash
cd nodeServer
```

Install packages:

```bash
npm install express socket.io
```

---

# Running the Application

Inside `nodeServer` folder run:

```bash
node server.js
```

Server will start on:

```bash
http://localhost:3000
```

---

# How It Works

## User Join Flow

1. User opens app
2. User enters name
3. Socket connection established
4. Server stores username
5. All users receive join notification

---

## Messaging Flow

1. User sends message
2. Client emits `send`
3. Server receives message
4. Server broadcasts message
5. Other users receive instantly

---

# Socket Events

| Event | Description |
|---|---|
| `connection` | New user connected |
| `join` | User joined chat |
| `send` | Send message |
| `receive` | Receive message |
| `disconnect` | User disconnected |
| `user-joined` | Broadcast join notification |
| `user-left` | Broadcast leave notification |

---

# Example Socket Connection

```javascript
const socket = io("http://localhost:3000");
```

---

# Example Send Message

```javascript
socket.emit("send", message);
```

---

# Example Receive Message

```javascript
socket.on("receive", (data) => {
    appendMessage(data.message, "left", {
        sender: data.name
    });
});
```

---

# Future Improvements

- 🔐 Authentication system
- 💬 Private messaging
- 🏠 Multiple chat rooms
- 🗄️ MongoDB integration
- 📂 File sharing
- 📹 Video calling
- 🐳 Docker deployment

---

# License

This project is open-source and available for educational purposes.

---

# Author

Developed by Sufyan Chamadiya 🚀