/*CMD
  command: /resetapi
  help: Reset API to built-in native engine
  need_reply: false
CMD*/

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!*");
  return;
}

Bot.setProperty("API_URL", null, "string");

Api.sendMessage({
  text: "✅ *Reset to Built-in Engine Successfully!*\n\nThe bot is now using the high-speed native engine directly inside Bots.Business. No external server needed!",
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "🔙 Back to Admin", callback_data: "/admin" }]
    ]
  }
});
