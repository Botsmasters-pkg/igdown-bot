/*CMD
  command: /error_settings
  help: View and configure custom error message
  need_reply: false
CMD*/

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!*");
  return;
}

let defaultUsernames = "@codevexa @TOXIC_ADMINN";
let supportUsers = Bot.getProperty("support_usernames") || defaultUsernames;
let defaultErrorMsg = "❌ *Download Failed*\nPlease try again later or send screenshot to " + supportUsers;
let errorMsg = Bot.getProperty("custom_error_msg") || defaultErrorMsg;

let text = 
  "💬 *ERROR & SUPPORT SETTINGS*\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "📌 *Active Message shown to users on error:*\n\n" +
  errorMsg + "\n\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "👤 *Current Support Handle(s):* `" + supportUsers + "`\n\n" +
  "⚡ *Choose what you want to edit:*";

Api.sendMessage({
  text: text,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "✏️ Change Support Username(s)", callback_data: "/set_support_user", style: "primary" }],
      [{ text: "📝 Change Full Error Text", callback_data: "/set_error_msg", style: "primary" }],
      [{ text: "🔄 Reset to Default", callback_data: "/reset_error_msg", style: "danger" }],
      [{ text: "🔙 Back to Admin Panel", callback_data: "/admin", style: "success" }]
    ]
  }
});
