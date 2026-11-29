/*CMD
  command: /reset_error_msg
  help: Reset custom error message to default
  need_reply: false
CMD*/

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!*");
  return;
}

Bot.setProperty("custom_error_msg", null, "string");
Bot.setProperty("support_usernames", null, "string");

let defaultMsg = "❌ *Download Failed*\nPlease try again later or send screenshot to @codevexa @TOXIC_ADMINN";

Api.sendMessage({
  text: "✅ *Reset to Default Successfully!*\n\nDefault message:\n" + defaultMsg,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "🔙 Back to Admin", callback_data: "/admin" }]
    ]
  }
});
