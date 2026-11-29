/*CMD
  command: /add_private_channel
  help: Add a private channel with title and invite link
  need_reply: true
  answer: 🔒 *Add Private Channel*\n━━━━━━━━━━━━━━━━━━━━━\nPlease send your Private Channel Invite Link.\n\n*Format options:*\n1. Just send the invite link:\n`https://t.me/+YourInviteLink`\n\n2. Or with a custom title:\n`VIP Movies | https://t.me/+YourInviteLink`\n\nSend /cancel to go back.
CMD*/

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!*");
  return;
}

let input = (message || "").trim();

if (!input || input === "/cancel") {
  Bot.sendMessage("❌ *Operation Cancelled.*");
  Bot.run({ command: "/channels" });
  return;
}

let title = "Private Channel";
let link = "";

if (input.indexOf("|") !== -1) {
  let parts = input.split("|");
  title = parts[0].trim();
  link = parts[1].trim();
} else {
  link = input;
}

// Clean and extract link if text has other words
let parts = link.split(" ");
for (let p = 0; p < parts.length; p++) {
  if (parts[p].indexOf("t.me/") !== -1) {
    link = parts[p].trim();
    break;
  }
}

if (!link.startsWith("https://t.me/") && !link.startsWith("http://t.me/")) {
  if (link.startsWith("+") || link.startsWith("joinchat/")) {
    link = "https://t.me/" + link;
  } else if (link.startsWith("@")) {
    link = "https://t.me/" + link.substring(1);
    title = input;
  } else {
    Bot.sendMessage("❌ *Invalid Invite Link!*\n\nPlease provide a valid Telegram link starting with `https://t.me/+...`\n\n*Example:*\n`https://t.me/+aBcDeFg123`\n\nPlease try again or send /cancel.");
    Bot.run({ command: "/add_private_channel" });
    return;
  }
}

let channelObj = {
  type: "private",
  name: title || "Private Channel",
  link: link
};

let rawChannels = Bot.getProperty("channels", []);
rawChannels.push(channelObj);
Bot.setProperty("channels", rawChannels, "json");

Api.sendMessage({
  text: "✅ *Private Channel Added Successfully!*\n━━━━━━━━━━━━━━━━━━━━━\n🔒 *Title:* `" + channelObj.name + "`\n🔗 *Invite Link:* `" + link + "`\n\nUsers must join this channel before downloading media.",
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "📢 View Channels List", callback_data: "/channels", style: "primary" }],
      [{ text: "🔙 Back to Admin", callback_data: "/admin", style: "success" }]
    ]
  }
});
