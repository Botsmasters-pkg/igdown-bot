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

let defaultErrorMsg = "⚠️ *Download Failed!*\n\nPlease try again later or contact @Toxic if you face any issues.";
let errorMsg = Bot.getProperty("custom_error_msg") || defaultErrorMsg;

let text = 
  "💬 *ERROR & SUPPORT MESSAGE SETTINGS*\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "Current message shown to users when download fails or error occurs:\n\n" +
  errorMsg + "\n\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "You can change this message, website, or username (e.g. @Toxic) anytime using the button below:";

Api.sendMessage({
  text: text,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "✏️ Change Error Message", callback_data: "/set_error_msg" }],
      [{ text: "🔄 Reset to Default", callback_data: "/reset_error_msg" }],
      [{ text: "🔙 Back to Admin Panel", callback_data: "/admin" }]
    ]
  }
});
