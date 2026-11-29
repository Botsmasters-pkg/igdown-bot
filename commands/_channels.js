/*CMD
  command: /channels
  help: Manage public and private mandatory channels
  need_reply: false
CMD*/

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!*");
  return;
}

let rawChannels = Bot.getProperty("channels", []);
let channels = [];

// Normalize channels
for (let i = 0; i < rawChannels.length; i++) {
  let item = rawChannels[i];
  if (typeof item === "string") {
    let clean = item.replace("@", "");
    channels.push({
      type: "public",
      name: item.startsWith("@") ? item : "@" + item,
      link: "https://t.me/" + clean
    });
  } else if (item && typeof item === "object") {
    channels.push(item);
  }
}

if (channels.length === 0) {
  Api.sendMessage({
    text: "📢 *CHANNELS MANAGER*\n━━━━━━━━━━━━━━━━━━━━━━━━━\n❌ *No mandatory channels added yet.*\n\nUsers can download media directly without joining any channel.\nAdd a Public or Private channel below to enable force-join protection!",
    parse_mode: "Markdown",
    reply_markup: {
      inline_keyboard: [
        [
          { text: "➕ Add Public Channel", callback_data: "/add_public_channel", style: "primary" },
          { text: "🔒 Add Private Channel", callback_data: "/add_private_channel", style: "success" }
        ],
        [
          { text: "🔙 Back to Admin", callback_data: "/admin", style: "primary" }
        ]
      ]
    }
  });
  return;
}

let text = "📢 *CHANNELS MANAGER*\n━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
           "Total Active Channels: *" + channels.length + "*\n\n";

let buttons = [];

for (let i = 0; i < channels.length; i++) {
  let ch = channels[i];
  let icon = ch.type === "private" ? "🔒" : "📢";
  let badge = ch.type === "private" ? "*(Private)*" : "*(Public)*";
  
  text += (i + 1) + ". " + icon + " *" + ch.name + "* " + badge + "\n";
  text += "   🔗 `" + ch.link + "`\n\n";

  buttons.push([
    { text: "❌ Delete " + icon + " " + ch.name, callback_data: "/delchannel " + i, style: "danger" }
  ]);
}

buttons.push([
  { text: "➕ Add Public Channel", callback_data: "/add_public_channel", style: "primary" },
  { text: "🔒 Add Private Channel", callback_data: "/add_private_channel", style: "success" }
]);

buttons.push([
  { text: "🔙 Back to Admin Panel", callback_data: "/admin", style: "primary" }
]);

text += "━━━━━━━━━━━━━━━━━━━━━━━━━\n👇 *Tap any channel below to delete it:*";

Api.sendMessage({
  text: text,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: buttons
  }
});
