/*CMD
  command: /add_private_channel
  help: Add a private channel with title and invite link
  need_reply: true
  answer: 🔒 *Add Private Channel*\n━━━━━━━━━━━━━━━━━━━━━\nPlease send the Channel Title and Invite Link separated by `|`.\n\n*Format:*\n`Channel Title | https://t.me/+InviteLink`\n\n*Example:*\n`VIP Movies | https://t.me/+aBcDeFg123`\n\nSend /cancel to go back.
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

if (input.indexOf("|") === -1) {
  Bot.sendMessage("❌ Invalid format! Please separate Title and Link with `|`.\n\n*Example:*\n`VIP Movies | https://t.me/+aBcDeFg123`\n\nPlease try again or send /cancel.");
  Bot.run({ command: "/add_private_channel" });
  return;
}

let parts = input.split("|");
let title = parts[0].trim();
let link = parts[1].trim();

if (!title) {
  title = "Private Channel";
}

if (!link.startsWith("https://t.me/") && !link.startsWith("http://t.me/")) {
  Bot.sendMessage("❌ Invalid invite link! Must start with `https://t.me/`.\n\nPlease try again or send /cancel.");
  Bot.run({ command: "/add_private_channel" });
  return;
}

let channelObj = {
  type: "private",
  name: title,
  link: link
};

let rawChannels = Bot.getProperty("channels", []);
rawChannels.push(channelObj);
Bot.setProperty("channels", rawChannels, "json");

Api.sendMessage({
  text: "✅ *Private Channel Added Successfully!*\n━━━━━━━━━━━━━━━━━━━━━\n🔒 *Title:* `" + title + "`\n🔗 *Invite Link:* `" + link + "`\n\nUsers must join this channel before downloading media.",
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "📢 View Channels List", callback_data: "/channels" }],
      [{ text: "🔙 Back to Admin", callback_data: "/admin" }]
    ]
  }
});
