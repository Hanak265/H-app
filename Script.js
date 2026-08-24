const input = document.getElementById("messageInput");
const chat = document.querySelector(".chat");

function sendMessage() {

  const text = input.value.trim();

  if (text === "") return;

  const message = document.createElement("div");

  message.className = "message sent";

  message.innerHTML = `
    ${text}
    <small>${getTime()} ✓</small>
  `;

  chat.appendChild(message);

  input.value = "";

  chat.scrollTop = chat.scrollHeight;

  // Automatic reply
  setTimeout(() => {

    const reply = document.createElement("div");

    reply.className = "message received";

    reply.innerHTML = `
      That's cool! 😎
      <small>${getTime()}</small>
    `;

    chat.appendChild(reply);

    chat.scrollTop = chat.scrollHeight;

  }, 1000);
}

function getTime() {

  const now = new Date();

  return now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

}

input.addEventListener("keydown", function(event) {

  if (event.key === "Enter") {
    sendMessage();
  }

});

function showPage(page) {

  if (page === "chats") {
    alert("Chats opened 💬");
  }

  if (page === "updates") {
    alert("Updates opened 🔄");
  }

  if (page === "communities") {
    alert("Communities opened 👥");
  }

  if (page === "calls") {
    alert("Calls opened 📞");
  }

      }
