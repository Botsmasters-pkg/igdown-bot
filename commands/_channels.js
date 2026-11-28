/*CMD
  command: /channels
  help: Manage mandatory channels
  need_reply: false
CMD*/

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!*");
  return;
}

let channels = Bot.getProperty("channels", []);

if (channels.length === 0) {
  Api.sendMessage({
    text: "📢 *Channel Management*\n\n❌ No channels are currently added.\n\nTo add a channel, use:\n`/addchannel @channel_username`",
    parse_mode: "Markdown",
    reply_markup: {
      inline_keyboard: [
        [{ text: "➕ Add Channel", callback_data: "/addchannel" }],
        [{ text: "🔙 Back to Admin", callback_data: "/admin" }]
      ]
    }
  });
  return;
}

let text = "📢 *Connected Mandatory Channels (" + channels.length + "):*\n\n";
let buttons = [];

for (let i = 0; i < channels.length; i++) {
  let ch = channels[i];
  text += (i + 1) + ". `" + ch + "`\n";
  buttons.push([
    { text: "❌ Remove " + ch, callback_data: "/delchannel " + ch }
  ]);
}

text += "\nTo add more, send: `/addchannel @username`";
buttons.push([{ text: "🔙 Back to Admin", callback_data: "/admin" }]);

Api.sendMessage({
  text: text,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: buttons
  }
});
