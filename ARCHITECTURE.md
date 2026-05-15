# System Architecture

---

# High Level Architecture

```mermaid
flowchart TD

    A[👤 User Browser]
    B[🌐 Frontend UI]
    C[⚡ script.js]
    D[🔌 Socket.IO Client]

    E[🚀 Node.js Server]
    F[📡 Express Server]
    G[⚡ Socket.IO Server]

    H[👥 Connected Users]

    A --> B
    B --> C
    C --> D

    D --> E
    E --> F
    E --> G

    G --> H
    G --> D
```

---

# Real-Time Communication Flow

```mermaid
sequenceDiagram

    participant User1
    participant SocketServer
    participant User2

    User1->>SocketServer: send(message)

    SocketServer->>User2: receive(message)

    User2->>SocketServer: send(message)

    SocketServer->>User1: receive(message)
```

---

# User Join Flow

```mermaid
flowchart LR

    A[👤 User Opens App]
    B[✍️ Enter Username]
    C[🔌 Socket Connected]
    D[📢 Broadcast User Joined]
    E[💬 Start Chatting]

    A --> B --> C --> D --> E
```

---

# User Disconnect Flow

```mermaid
flowchart LR

    A[❌ User Closes Tab]
    B[🔌 Socket Disconnect]
    C[🗑️ Remove User]
    D[📢 Broadcast User Left]

    A --> B --> C --> D
```

---

# Backend Architecture

```mermaid
flowchart TD

    A[server.js]

    A --> B[Express Server]
    A --> C[HTTP Server]
    A --> D[Socket.IO Server]

    D --> E[Connection Handling]
    D --> F[Join Events]
    D --> G[Message Events]
    D --> H[Disconnect Events]
```

---

# Frontend Architecture

```mermaid
flowchart TD

    A[index.html]
    B[style.css]
    C[script.js]

    A --> C
    B --> A

    C --> D[Socket Connection]
    C --> E[Message Rendering]
    C --> F[Join Notifications]
    C --> G[Auto Scroll]
```

---

# Message Lifecycle

```mermaid
flowchart TD

    A[👤 User Types Message]
    B[⚡ socket.emit send]
    C[🚀 Server Receives Message]
    D[📡 Broadcast to Users]
    E[💬 Display on UI]

    A --> B --> C --> D --> E
```

---

# Connected Users Storage

```javascript
const users = {};
```

Stores:

```text
socket.id => username
```

---

# Scalability Improvements

- Redis Adapter
- MongoDB Storage
- Docker Deployment
- Kubernetes Scaling
- HTTPS Security
- JWT Authentication
- Chat Rooms
- Media Sharing

---

# Summary

This project demonstrates a lightweight real-time communication architecture using:

- Node.js
- Express.js
- Socket.IO
- WebSockets
- Event-driven messaging

The architecture is fast, scalable, and suitable for real-time applications like:

- Chat Apps
- Gaming Systems
- Live Dashboards
- Collaboration Platforms
- Notification Systems