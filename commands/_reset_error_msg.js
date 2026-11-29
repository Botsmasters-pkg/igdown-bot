/*CMD
  command: /reset_error_msg
  help: Reset custom error message to default
  need_reply: false
CMD*/

if (!user) return;

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ <b>Access Denied!</b>", { parse_mode: "HTML" });
  return;
}

Bot.setProperty("custom_error_msg", null, "string");
Bot.setProperty("support_usernames", null, "string");

let defaultMsg = "❌ <b>Download Failed</b>\nPlease try again later or send screenshot to @codevexa @TOXIC_ADMINN";

Api.sendMessage({
  text: "✅ <b>Reset to Default Successfully!</b>\n\nDefault message:\n" + defaultMsg,
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: [
      [{ text: "🔙 Back to Admin", callback_data: "/admin", style: "success" }]
    ]
  }
});
