/*CMD
  command: /error_settings
  help: View and configure custom error message
  need_reply: false
CMD*/

if (!user) return;

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ <b>Access Denied!</b>", { parse_mode: "HTML" });
  return;
}

let defaultUsernames = "@codevexa @TOXIC_ADMINN";
let supportUsers = Bot.getProperty("support_usernames") || defaultUsernames;
let defaultErrorMsg = "❌ <b>Download Failed</b>\nPlease try again later or send screenshot to " + supportUsers;
let errorMsg = Bot.getProperty("custom_error_msg") || defaultErrorMsg;

let text = 
  "💬 <b>ERROR &amp; SUPPORT SETTINGS</b>\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "📌 <b>Active Message shown to users on error:</b>\n\n" +
  errorMsg + "\n\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "👤 <b>Current Support Handle(s):</b> <code>" + supportUsers + "</code>\n\n" +
  "⚡ <b>Choose what you want to edit:</b>";

Api.sendMessage({
  text: text,
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: [
      [{ text: "✏️ Change Support Username(s)", callback_data: "/set_support_user", style: "primary" }],
      [{ text: "📝 Change Full Error Text", callback_data: "/set_error_msg", style: "primary" }],
      [{ text: "🔄 Reset to Default", callback_data: "/reset_error_msg", style: "danger" }],
      [{ text: "🔙 Back to Admin Panel", callback_data: "/admin", style: "success" }]
    ]
  }
});
