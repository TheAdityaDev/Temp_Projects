// List of users (in real-world applications, this data could come from a server)
const users = ["Alice", "Bob", "Charlie", "David", "Eve", "Frank"];

// Get the input field and mention list elements
const messageInput = document.getElementById("message-input");
const mentionList = document.getElementById("mention-list");
const pinMessage = document.getElementById("pin-message");

// Function to filter users based on input after "@"
function filterUsers(query) {
  return users.filter((user) =>
    user.toLowerCase().includes(query.toLowerCase())
  );
}

// Function to render filtered user list
function renderMentionList(filteredUsers) {
  mentionList.innerHTML = ""; // Clear previous results

  filteredUsers.forEach((user) => {
    const item = document.createElement("div");
    item.classList.add("mention-item");
    item.textContent = user;
    item.onclick = () => handleMentionSelect(user);
    mentionList.appendChild(item);
  });

  mentionList.style.display = filteredUsers.length ? "block" : "none"; // Show/hide list based on results
}

// Function to handle mention selection
function handleMentionSelect(user) {
  // Insert the mentioned user into the textarea
  const cursorPosition = messageInput.selectionStart;
  const messageText = messageInput.value;
  messageInput.value =
    messageText.slice(0, cursorPosition - mentionText.length) +
    `@${user} ` +
    messageText.slice(cursorPosition);

  // Pin the message with the mentioned user
  pinMessage.innerHTML = `Pinned message: @${user} has been mentioned.`;

  // Hide mention list
  mentionList.style.display = "none";
}

// Listen for input in the message textarea
messageInput.addEventListener("input", () => {
  const messageText = messageInput.value;
  const mentionText = messageText.slice(messageText.lastIndexOf("@") + 1);

  if (mentionText.startsWith("@")) {
    // If user typed "@" start showing suggestions
    const filteredUsers = filterUsers(mentionText);
    
    renderMentionList(filteredUsers);
  } else {
    mentionList.style.display = "none"; // Hide suggestion list if not typing @
  }
});
