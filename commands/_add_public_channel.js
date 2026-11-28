/*CMD
  command: /add_public_channel
  help: Add a public channel with @username
  need_reply: true
  answer: 📢 *Add Public Channel*\n━━━━━━━━━━━━━━━━━━━━━\nPlease enter the public channel username starting with `@` (e.g. `@mychannel`):\n\nSend /cancel to go back.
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

if (!input.startsWith("@")) {
  Bot.sendMessage("❌ Channel username must start with `@` (e.g. `@mychannel`).\n\nPlease try again or send /cancel.");
  Bot.run({ command: "/add_public_channel" });
  return;
}

let clean = input.replace("@", "");
let channelObj = {
  type: "public",
  name: input,
  link: "https://t.me/" + clean
};

let rawChannels = Bot.getProperty("channels", []);
let exists = false;

for (let i = 0; i < rawChannels.length; i++) {
  let c = rawChannels[i];
  let cName = typeof c === "string" ? c : c.name;
  if (cName.toLowerCase() === input.toLowerCase()) {
    exists = true;
    break;
  }
}

if (exists) {
  Bot.sendMessage("⚠️ Channel `" + input + "` is already in the list!");
  Bot.run({ command: "/channels" });
  return;
}

rawChannels.push(channelObj);
Bot.setProperty("channels", rawChannels, "json");

Api.sendMessage({
  text: "✅ *Public Channel Added Successfully!*\n━━━━━━━━━━━━━━━━━━━━━\n📢 *Name:* `" + input + "`\n🔗 *Link:* `https://t.me/" + clean + "`\n\nUsers must join this channel before downloading media.",
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "📢 View Channels List", callback_data: "/channels" }],
      [{ text: "🔙 Back to Admin", callback_data: "/admin" }]
    ]
  }
});
