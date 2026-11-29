/*CMD
  command: /addchannel
  help: Channel type selection menu
  need_reply: false
CMD*/

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!*");
  return;
}

let text = 
  "➕ *ADD MANDATORY CHANNEL*\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "What type of channel do you want to add?\n\n" +
  "• 📢 *Public Channel:* Uses public `@username` (or `https://t.me/channel`)\n" +
  "• 🔒 *Private Channel:* Uses private invite link (`https://t.me/+...`)\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "👇 *Select an option:*";

Api.sendMessage({
  text: text,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [
        { text: "📢 Add Public Channel", callback_data: "/add_public_channel", style: "primary" },
        { text: "🔒 Add Private Channel", callback_data: "/add_private_channel", style: "success" }
      ],
      [
        { text: "🔙 Back to Channels", callback_data: "/channels", style: "primary" },
        { text: "👑 Admin Panel", callback_data: "/admin", style: "primary" }
      ]
    ]
  }
});
