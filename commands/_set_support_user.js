/*CMD
  command: /set_support_user
  help: Change support username(s) in error message
  need_reply: true
  answer: 👤 *Change Support Username(s)*\n━━━━━━━━━━━━━━━━━━━━━\nPlease enter the support username(s) to show in the error message.\n\n*Current default:*\n`@codevexa @TOXIC_ADMINN`\n\n*Example input:*\n`@codevexa @TOXIC_ADMINN`\n\nSend /cancel to keep current username(s).
CMD*/

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!*");
  return;
}

let input = (message || "").trim();

if (!input || input === "/cancel") {
  Bot.sendMessage("❌ *Cancelled.* Keeping current support usernames.");
  Bot.run({ command: "/error_settings" });
  return;
}

Bot.setProperty("support_usernames", input, "string");

let newMsg = "❌ *Download Failed*\nPlease try again later or send screenshot to " + input;
Bot.setProperty("custom_error_msg", newMsg, "string");

Api.sendMessage({
  text: "✅ *Support Username(s) Updated Successfully!*\n━━━━━━━━━━━━━━━━━━━━━\n👤 *Active Usernames:* `" + input + "`\n\n💬 *New Full Error Message:*\n" + newMsg,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "💬 View Error Settings", callback_data: "/error_settings" }],
      [{ text: "🔙 Back to Admin", callback_data: "/admin" }]
    ]
  }
});
