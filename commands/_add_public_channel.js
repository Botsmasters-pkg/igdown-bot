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

// Clean input
let clean = input;
if (clean.startsWith("https://t.me/")) {
  clean = clean.replace("https://t.me/", "");
} else if (clean.startsWith("http://t.me/")) {
  clean = clean.replace("http://t.me/", "");
}

let isPrivate = clean.startsWith("+") || clean.indexOf("joinchat") !== -1;
let chObj;

if (isPrivate) {
  chObj = {
    type: "private",
    name: "Private Channel",
    link: "https://t.me/" + clean
  };
} else {
  let uName = clean.startsWith("@") ? clean : "@" + clean.replace("@", "");
  chObj = {
    type: "public",
    name: uName,
    link: "https://t.me/" + uName.replace("@", "")
  };
}

let rawChannels = Bot.getProperty("channels", []);
rawChannels.push(chObj);
Bot.setProperty("channels", rawChannels, "json");

Api.sendMessage({
  text: "✅ *Channel Added Successfully!*\n━━━━━━━━━━━━━━━━━━━━━\n📢 *Name:* `" + chObj.name + "`\n🔗 *Link:* `" + chObj.link + "`\n\nUsers must join this channel before downloading media.",
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "📢 View Channels List", callback_data: "/channels", style: "primary" }],
      [{ text: "🔙 Back to Admin", callback_data: "/admin", style: "success" }]
    ]
  }
});
