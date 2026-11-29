/*CMD
  command: /help
  help: Help instructions and contact
  need_reply: false
CMD*/

if (!user) return;

let helpAdmin = Bot.getProperty("help_admin_username") || "@botadminshere";
let cleanHandle = helpAdmin.replace(/^@/, "").replace(/https?:\/\/t\.me\//, "").trim();
let displayHandle = "@" + cleanHandle;
let helpUrl = "https://t.me/" + cleanHandle;

let text = 
  "📖 <b>Help &amp; Support</b>\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "Need help, have questions, or facing issues with downloads?\n\n" +
  "👉 <i>Click the button below to message our admin:</i>";

let buttons = [
  [{ text: displayHandle, url: helpUrl }],
  [{ text: "🔙 Back to Menu", callback_data: "/start", style: "primary" }]
];

Api.sendMessage({
  text: text,
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: buttons
  }
});
