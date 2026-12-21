
const robloxKnowledge = [
  {
    keywords: ["robux", "get robux", "free robux"],
    answer: "Robux is Roblox's virtual currency. You can buy it through official Roblox channels or earn it through eligible creator features. NEVER use Robux generators or websites promising free Robux!"
  },
  {
    keywords: ["blox fruits", "fruit"],
    answer: "Blox Fruits is an adventure game inspired by One Piece! You can collect fruits, unlock abilities, fight bosses, explore islands, and level up. Different fruits have different powers."
  },
  {
    keywords: ["adopt me", "pets"],
    answer: "Adopt Me! is a popular Roblox pet and roleplay game. You can hatch eggs, collect pets, trade, decorate your house, and explore with friends."
  },
  {
    keywords: ["brookhaven"],
    answer: "Brookhaven is a Roblox roleplay game where you can drive cars, own houses, choose jobs, and create stories with other players."
  },
  {
    keywords: ["grow a garden"],
    answer: "Grow a Garden is a Roblox farming game. Plant seeds, grow crops, harvest them, earn money, and expand your garden!"
  },
  {
    keywords: ["murder mystery", "mm2"],
    answer: "Murder Mystery 2 is a Roblox mystery game with three roles: Innocent, Sheriff, and Murderer. Innocents survive, the Sheriff tries to stop the Murderer, and the Murderer tries to eliminate everyone."
  },
  {
    keywords: ["doors"],
    answer: "DOORS is a Roblox horror game where you explore rooms, solve challenges, and avoid dangerous entities. Pay attention to sounds and hiding spots!"
  },
  {
    keywords: ["obby"],
    answer: "An obby is an obstacle course! Jump across platforms, dodge traps, avoid falling, and reach the finish."
  },
  {
    keywords: ["avatar", "outfit", "clothes"],
    answer: "Open the Avatar section on Roblox to customize your character. You can change clothes, accessories, body parts, animations, and more."
  },
  {
    keywords: ["roblox studio", "make a game", "create a game"],
    answer: "Roblox Studio is the official game creation tool. You can build maps, add parts, create scripts with Luau, test your game, and publish it."
  },
  {
    keywords: ["lua", "luau", "script"],
    answer: "Roblox uses Luau, a scripting language based on Lua. Example: print('Hello Roblox!') displays a message in the Output window."
  },
  {
    keywords: ["leaderboard"],
    answer: "You can create leaderboards in Roblox Studio using a Folder named leaderstats inside each player's object. Add values such as Coins, Wins, or Level."
  },
  {
    keywords: ["obby script", "kill brick"],
    answer: "In Roblox Studio, add a Script inside a Part and use: script.Parent.Touched:Connect(function(hit) local hum = hit.Parent:FindFirstChildOfClass('Humanoid') if hum then hum.Health = 0 end end)"
  },
  {
    keywords: ["lag", "fps", "slow"],
    answer: "Try lowering Roblox graphics quality, closing other apps, checking your internet connection, and restarting Roblox to improve performance."
  },
  {
    keywords: ["hacked", "password", "account security"],
    answer: "Protect your Roblox account with a unique password and 2-step verification. Never share passwords or verification codes. Only log in through the official Roblox website."
  },
  {
    keywords: ["trade", "trading"],
    answer: "Some Roblox games have trading systems. Always check item values, use the official trading window, and avoid trust trades."
  },
  {
    keywords: ["premium"],
    answer: "Roblox Premium is a paid membership with benefits such as a monthly Robux allowance. Check Roblox's official website for current details."
  },
  {
    keywords: ["ban", "banned"],
    answer: "If Roblox moderates your account, read the moderation notice. You may be able to appeal through Roblox Support."
  },
  {
    keywords: ["hello", "hi", "hey"],
    answer: "HEYYY! 👋 Welcome to BloxBot! I'm your Roblox helper. What Roblox question do you have?"
  },
  {
    keywords: ["who are you", "your name"],
    answer: "I'm BloxBot 🤖 Your Roblox-only assistant! Ask me about Roblox games, Studio, scripting, Robux, and more."
  }
];

function getRobloxAnswer(question) {
  const words = question.toLowerCase().match(/[a-z0-9]+/g) || [];

  if (words.length === 0) {
    return "Ask me something about Roblox! 🎮";
  }

  let bestAnswer = null;
  let bestScore = 0;

  for (const item of robloxKnowledge) {
    let score = 0;

    for (const keyword of item.keywords) {
      const keyWords = keyword.toLowerCase().split(" ");

      if (question.toLowerCase().includes(keyword.toLowerCase())) {
        score += keyWords.length + 2;
      } else if (keyWords.every(word => words.includes(word))) {
        score += keyWords.length;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestAnswer = item.answer;
    }
  }

  if (bestAnswer) return bestAnswer;

  return "I don't know that Roblox question yet! 🤔 Try asking about Blox Fruits, Adopt Me, Brookhaven, Robux, Roblox Studio, or scripting.";
}

// Safely display messages
function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function sendMessage() {
  const input = document.getElementById("user-input");
  const chat = document.getElementById("chat-box");

  if (!input || !chat) {
    console.error("BloxBot: Check your HTML element IDs!");
    return;
  }

  const question = input.value.trim();
  if (!question) return;

  const answer = getRobloxAnswer(question);

  chat.insertAdjacentHTML("beforeend", `
    <div class="user-message">
      <strong>You:</strong> ${escapeHTML(question)}
    </div>
    <div class="bot-message">
      <strong>🤖 BloxBot:</strong> ${escapeHTML(answer)}
    </div>
  `);

  input.value = "";
  chat.scrollTop = chat.scrollHeight;
}

// Press Enter to send
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("user-input");

  if (input) {
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") sendMessage();
    });
  }
});
