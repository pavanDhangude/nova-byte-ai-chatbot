document.addEventListener("DOMContentLoaded", function () {

    const sendBtn = document.getElementById('sendBtn');
    const voiceBtn = document.getElementById('voiceBtn');
    const userInput = document.getElementById('userInput');
    const chatWindow = document.getElementById('chatWindow');
    const typing = document.getElementById('typing');

    // PAGE LOAD PAR FORCE HIDE (IMPORTANT)
    typing.classList.add("hidden");

    // SEND MESSAGE
    sendBtn.addEventListener("click", sendMessage);
    userInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") sendMessage();
    });

    function sendMessage() {
        let text = userInput.value.trim();
        if (text === "") return;

        appendMessage("user", text);
        userInput.value = "";

        showTyping(true); // Only here typing starts
        getAIResponse(text);
    }

    function appendMessage(sender, text) {

        let msgDiv = document.createElement("div");
        msgDiv.className = `message ${sender}`;

        msgDiv.innerHTML = `
            <img src="/img/${sender}.png" class="avatar">
            <div class="msg-box">${text}</div>
        `;

        chatWindow.appendChild(msgDiv);
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }

    // API CALL
    async function getAIResponse(query) {
        try {
            const response = await fetch(`/chat?q=${query}`);
            const data = await response.text();

            showTyping(false);  // AI reply → stop typing
            appendMessage("ai", data);

        } catch (error) {
            showTyping(false);
            appendMessage("ai", "❌ Error occurred.");
        }
    }

    // CONTROL TYPING VISIBILITY
    function showTyping(show) {
        if (show) {
            typing.classList.remove("hidden");
        } else {
            typing.classList.add("hidden");
        }
    }

});
