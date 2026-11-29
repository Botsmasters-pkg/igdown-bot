/*CMD
  command: /set_error_msg
  help: Set custom error and support message
  need_reply: true
  answer: 💬 *Set Custom Error / Support Message*\n━━━━━━━━━━━━━━━━━━━━━\nPlease enter the full custom message shown to users when a download error occurs.\n\n*Default:*\n`❌ Download Failed\nPlease try again later or send screenshot to @codevexa @TOXIC_ADMINN`\n\nSend /cancel to keep current message.
CMD*/

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!*");
  return;
}

let input = (message || "").trim();

if (!input || input === "/cancel") {
  Bot.sendMessage("❌ *Cancelled.* Keeping current error message.");
  Bot.run({ command: "/error_settings" });
  return;
}

Bot.setProperty("custom_error_msg", input, "string");

Api.sendMessage({
  text: "✅ *Error Message Updated Successfully!*\n━━━━━━━━━━━━━━━━━━━━━\n💬 *New Message:*\n" + input,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "💬 View Error Settings", callback_data: "/error_settings" }],
      [{ text: "🔙 Back to Admin", callback_data: "/admin" }]
    ]
  }
});
