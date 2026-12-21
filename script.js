
const knowledge = [
  {
    keywords: ["kill brick", "killbrick", "kill part"],
    answer: `HOW TO MAKE A KILL BRICK IN ROBLOX STUDIO 🔥

1. Open Roblox Studio.
2. Create a Part.
3. Select the Part.
4. Insert a Script inside it.
5. Delete the default code.
6. Paste this:

script.Parent.Touched:Connect(function(hit)
    local humanoid = hit.Parent:FindFirstChildOfClass("Humanoid")

    if humanoid then
        humanoid.Health = 0
    end
end)

7. Press Play.
8. Touch the brick to test it!

TIP: Change the Part's color to red to make it look dangerous!` 
  },
  {
    keywords: ["leaderboard", "leader stats"],
    answer: `HOW TO MAKE A LEADERBOARD:

1. Open Roblox Studio.
2. Insert a Script into ServerScriptService.
3. Paste this code:

game.Players.PlayerAdded:Connect(function(player)
    local stats = Instance.new("Folder")
    stats.Name = "leaderstats"
    stats.Parent = player

    local coins = Instance.new("IntValue")
    coins.Name = "Coins"
    coins.Value = 0
    coins.Parent = stats
end)

Players will now have a Coins leaderboard!`
  },
  {
    keywords: ["speed", "walk speed"],
    answer: `HOW TO CHANGE PLAYER SPEED:

Put a Script inside ServerScriptService:

game.Players.PlayerAdded:Connect(function(player)
    player.CharacterAdded:Connect(function(character)
        local humanoid = character:WaitForChild("Humanoid")
        humanoid.WalkSpeed = 32
    end)
end)

The normal Roblox WalkSpeed is 16. This changes it to 32!`
  },
  {
    keywords: ["jump power", "high jump"],
    answer: `HOW TO MAKE PLAYERS JUMP HIGHER:

Put a Script inside ServerScriptService:

game.Players.PlayerAdded:Connect(function(player)
    player.CharacterAdded:Connect(function(character)
        local humanoid = character:WaitForChild("Humanoid")
        humanoid.UseJumpPower = true
        humanoid.JumpPower = 100
    end)
end)

Try changing 100 to another number!`
  },
  {
    keywords: ["blox fruits"],
    answer: "Blox Fruits is an adventure game inspired by One Piece. Explore islands, collect fruits, unlock abilities, fight bosses, and level up your character!"
  },
  {
    keywords: ["adopt me"],
    answer: "Adopt Me! is a Roblox roleplay game where you can hatch eggs, collect pets, trade, decorate houses, and explore with friends."
  },
  {
    keywords: ["brookhaven"],
    answer: "Brookhaven is a Roblox roleplay game. You can drive cars, own houses, choose jobs, and roleplay with other players."
  },
  {
    keywords: ["grow a garden"],
    answer: "Grow a Garden is a Roblox farming game where you plant seeds, grow crops, harvest them, and expand your garden."
  },
  {
    keywords: ["doors"],
    answer: "DOORS is a Roblox horror game. Explore rooms, listen for sounds, avoid dangerous entities, and find ways to survive!"
  },
  {
    keywords: ["murder mystery", "mm2"],
    answer: "Murder Mystery 2 has three roles: Innocent, Sheriff, and Murderer. Innocents survive, the Sheriff tries to stop the Murderer, and the Murderer tries to eliminate everyone."
  },
  {
    keywords: ["obby"],
    answer: "An obby is an obstacle course in Roblox. Jump over platforms, avoid traps, dodge obstacles, and reach the finish!"
  },
  {
    keywords: ["robux"],
    answer: "Robux is Roblox's virtual currency. You can purchase it through official Roblox channels or earn it through eligible creator features. Be careful of free Robux scams!"
  },
  {
    keywords: ["avatar", "outfit"],
    answer: "You can customize your Roblox avatar with shirts, pants, accessories, faces, body parts, and animations in the Avatar section."
  },
  {
    keywords: ["roblox studio", "make a game", "create a game"],
    answer: "Roblox Studio is Roblox's official game creation tool. You can build worlds, add parts, write Luau scripts, test games, and publish your creations!"
  },
  {
    keywords: ["luau", "lua", "scripting", "script"],
    answer: "Roblox uses Luau, a programming language based on Lua. You can use it to create doors, shops, leaderboards, weapons, enemies, and game systems!"
  },
  {
    keywords: ["lag", "fps"],
    answer: "Try lowering your graphics quality, closing background apps, checking your internet connection, and restarting Roblox to improve performance."
  },
  {
    keywords: ["hacked", "account security", "password"],
    answer: "Protect your Roblox account! Use a strong unique password, enable 2-step verification, and never share your password or verification codes."
  },
  {
    keywords: ["trade", "trading"],
    answer: "Some Roblox games have trading systems. Always check item values, use official trading windows, and avoid trust trades."
  },
  {
    keywords: ["hello", "hi", "hey"],
    answer: "HEYYY! 👋 Welcome to BloxBot! Ask me anything about Roblox!"
  },
  {
    keywords: ["who are you", "your name"],
    answer: "I'm BloxBot AI 🤖 Your Roblox-only assistant! I help with Roblox games, Studio, scripting, Robux, and more."
  },
  {
    keywords: ["help", "what can you do"],
    answer: "I can help with Roblox games, Roblox Studio, Luau scripting, Robux safety, avatars, and game development. Ask me a question!"
  }
];

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/kill\s*brick/g, "kill brick")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getRobloxAnswer(question) {
  const q = normalize(question);

  if (!q) return "Type a Roblox question first! 🎮";

  let bestMatch = null;
  let bestScore = 0;

  for (const item of knowledge) {
    for (const keyword of item.keywords) {
      const key = normalize(keyword);

      if (q.includes(key)) {
        const score = key.length + 10;

        if (score > bestScore) {
          bestScore = score;
          bestMatch = item;
        }
      }
    }
  }

  if (bestMatch) return bestMatch.answer;

  if (
    q.includes("roblox") ||
    q.includes("studio") ||
    q.includes("game") ||
    q.includes("player") ||
    q.includes("part")
  ) {
    return "I don't have an answer for that Roblox question yet! Try asking about Roblox Studio, scripting, Blox Fruits, Robux, or game development.";
  }

  return "I'm BloxBot, a Roblox-only assistant! 🎮 I can help with Roblox games, Studio, scripting, and Robux. Try asking me a Roblox question!";
}

function addMessage(text, type) {
  const chat = document.getElementById("chat-box");

  const message = document.createElement("div");
  message.className = `message ${type}-message`;

  if (type === "bot") {
    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "🤖";
    message.appendChild(avatar);
  }

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  message.appendChild(bubble);
  chat.appendChild(message);
  chat.scrollTop = chat.scrollHeight;
}

function sendMessage(question) {
  const input = document.getElementById("user-input");
  const text = (question || input.value).trim();

  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  const answer = getRobloxAnswer(text);

  setTimeout(() => {
    addMessage(answer, "bot");
  }, 250);
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("chat-form");
  const input = document.getElementById("user-input");

  form.addEventListener("submit", event => {
    event.preventDefault();
    sendMessage();
  });

  document.querySelectorAll(".suggestions button").forEach(button => {
    button.addEventListener("click", () => {
      sendMessage(button.dataset.question);
    });
  });
});
