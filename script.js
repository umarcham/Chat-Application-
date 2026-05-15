const socket = io("http://localhost:3000");

const name = prompt("Enter your name")?.trim() || "Guest";
socket.emit("join", name);

const form = document.querySelector(".chat-footer");
const input = document.querySelector(".chat-footer input");
const chatBody = document.querySelector(".chat-body");

const appendMessage = (message, position, options = {}) => {
    const { sender = "", system = false } = options;
    const wrapper = document.createElement("div");
    wrapper.classList.add("message", position);

    if (system) {
        wrapper.classList.add("system-message");
        wrapper.textContent = message;
    } else {
        wrapper.innerHTML = `
            <div class="message-avatar">${sender ? sender.charAt(0).toUpperCase() : position === 'right' ? 'Y' : 'U'}</div>
            <div>
                <div class="message-content">
                    <p>${message}</p>
                </div>
                <div class="message-meta">
                    <span>${sender || (position === 'right' ? 'You' : 'Team')}</span>
                    <span>${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
            </div>
        `;
    }

    chatBody.appendChild(wrapper);
    chatBody.scrollTop = chatBody.scrollHeight;
};

appendMessage(`Welcome to Executive Briefing, ${name}.`, "center", { system: true });
appendMessage("You joined the channel.", "right", { sender: name });

socket.on("user-joined", (user) => {
    appendMessage(`${user} joined the discussion.`, "center", { system: true });
});

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const message = input.value.trim();
    if (!message) return;

    appendMessage(message, "right", { sender: name });
    socket.emit("send", message);
    input.value = "";
});

socket.on("receive", (data) => {
    appendMessage(data.message, "left", { sender: data.name });
});

socket.on("user-left", (user) => {
    appendMessage(`${user} left the conversation.`, "center", { system: true });
});