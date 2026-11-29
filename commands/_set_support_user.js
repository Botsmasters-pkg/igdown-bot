/*CMD
  command: /set_support_user
  help: Change support username(s) in error message
  need_reply: true
  answer: 👤 <b>Change Support Username(s)</b>\n━━━━━━━━━━━━━━━━━━━━━\nPlease enter the support username(s) to show in the error message.\n\n<b>Current default:</b>\n<code>@codevexa @TOXIC_ADMINN</code>\n\n<b>Example input:</b>\n<code>@codevexa @TOXIC_ADMINN</code>\n\nSend /cancel to keep current username(s).
CMD*/

if (!user) return;

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ <b>Access Denied!</b>", { parse_mode: "HTML" });
  return;
}

let input = (message || "").trim();

if (!input || input === "/cancel") {
  Bot.sendMessage("❌ <b>Cancelled.</b> Keeping current support usernames.", { parse_mode: "HTML" });
  Bot.run({ command: "/error_settings" });
  return;
}

Bot.setProperty("support_usernames", input, "string");

let newMsg = "❌ <b>Download Failed</b>\nPlease try again later or send screenshot to " + input;
Bot.setProperty("custom_error_msg", newMsg, "string");

Api.sendMessage({
  text: "✅ <b>Support Username(s) Updated Successfully!</b>\n━━━━━━━━━━━━━━━━━━━━━\n👤 <b>Active Usernames:</b> <code>" + input + "</code>\n\n💬 <b>New Full Error Message:</b>\n" + newMsg,
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: [
      [{ text: "💬 View Error Settings", callback_data: "/error_settings", style: "primary" }],
      [{ text: "🔙 Back to Admin", callback_data: "/admin", style: "success" }]
    ]
  }
});
