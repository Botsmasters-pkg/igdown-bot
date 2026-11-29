/*CMD
  command: /set_error_msg
  help: Set custom error and support message
  need_reply: true
  answer: 💬 <b>Set Custom Error / Support Message</b>\n━━━━━━━━━━━━━━━━━━━━━\nPlease enter the full custom message shown to users when a download error occurs.\n\n<b>Default:</b>\n<code>❌ Download Failed\nPlease try again later or send screenshot to @codevexa @TOXIC_ADMINN</code>\n\nSend /cancel to keep current message.
CMD*/

if (!user) return;

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ <b>Access Denied!</b>", { parse_mode: "HTML" });
  return;
}

let input = (message || "").trim();

if (!input || input === "/cancel") {
  Bot.sendMessage("❌ <b>Cancelled.</b> Keeping current error message.", { parse_mode: "HTML" });
  Bot.run({ command: "/error_settings" });
  return;
}

Bot.setProperty("custom_error_msg", input, "string");

Api.sendMessage({
  text: "✅ <b>Error Message Updated Successfully!</b>\n━━━━━━━━━━━━━━━━━━━━━\n💬 <b>New Message:</b>\n" + input,
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: [
      [{ text: "💬 View Error Settings", callback_data: "/error_settings", style: "primary" }],
      [{ text: "🔙 Back to Admin", callback_data: "/admin", style: "success" }]
    ]
  }
});
