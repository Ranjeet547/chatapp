function sendMessage() {
  const input = document.getElementById("messageInput");
  const message = input.value.trim();

  if (message !== "") {
    const chatBox = document.getElementById("chat-box");

    // Create a new message div
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", "user");
    messageDiv.textContent = message;

    // Append message
    chatBox.appendChild(messageDiv);

    // Scroll to bottom
    chatBox.scrollTop = chatBox.scrollHeight;

    // Clear input
    input.value = "";

    // Fake reply from "Other User"
    setTimeout(() => {
      const replyDiv = document.createElement("div");
      replyDiv.classList.add("message", "other");
      replyDiv.textContent = "Got it: " + message;
      chatBox.appendChild(replyDiv);
      chatBox.scrollTop = chatBox.scrollHeight;
    }, 1000);
  }
}
