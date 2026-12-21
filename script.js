
const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chat = document.getElementById("chat");

function addMessage(message, sender) {
  const div = document.createElement("div");

  div.className = sender;
  div.textContent = message;

  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function getRobloxAnswer(question) {
  const q = question.toLowerCase();

  if (q.includes("roblox")) {
    return "Roblox is an online platform where players can create, share, and play games!";
  }

  if (q.includes("robux")) {
    return "Robux is Roblox's virtual currency. You can use it to purchase avatar items and other things!";
  }

  if (q.includes("obby")) {
    return "An obby is an obstacle course in Roblox! Try jumping carefully and watching your steps.";
  }

  if (q.includes("blox fruits")) {
    return "Blox Fruits is a Roblox adventure game inspired by anime. You can explore islands, fight enemies, and discover fruits!";
  }

  if (q.includes("adopt me")) {
    return "Adopt Me! is a Roblox game where you can adopt pets, decorate homes, and trade items!";
  }

  if (q.includes("brookhaven")) {
    return "Brookhaven is a Roblox roleplay game where you can explore a town, own houses, and roleplay!";
  }

  if (q.includes("script") || q.includes("lua")) {
    return "Roblox Studio uses Luau, a scripting language based on Lua. You can use it to create game mechanics!";
  }

  if (q.includes("avatar")) {
    return "You can customize your Roblox avatar with clothes, accessories, animations, and more!";
  }

  if (q.includes("hello") || q.includes("hi")) {
    return "Hey there! 👋 Welcome to BloxBot AI! What would you like to know about Roblox?";
  }

  if (q.includes("help")) {
    return "Of course! I can answer questions about Roblox, Robux, avatars, games, and Roblox Studio!";
  }

  return "Hmm! I don't know that Roblox question yet. Try asking me about Robux, Roblox games, avatars, or scripting! 🤖";
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const question = input.value.trim();

  if (!question) return;

  addMessage(question, "user");

  const answer = getRobloxAnswer(question);

  setTimeout(function() {
    addMessage(answer, "bot");
  }, 500);

  input.value = "";
});


