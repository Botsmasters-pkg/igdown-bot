/*CMD
  command: /footer_settings
  help: Manage custom caption and ads footer
  need_reply: false
CMD*/

if (!user) return;

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ <b>Access Denied!</b>", { parse_mode: "HTML" });
  return;
}

let defaultFooter = "⚡ <b>Fast Instagram Downloader</b>";
let activeFooter = Bot.getProperty("caption_footer") || defaultFooter;

let text = 
  "📝 <b>CAPTION &amp; ADS FOOTER SETTINGS</b>\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "This footer message is attached below every downloaded Video, Photo, and Audio!\n\n" +
  "📌 <b>Active Caption Footer:</b>\n" +
  activeFooter + "\n\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "⚡ <b>Choose an action:</b>";

Api.sendMessage({
  text: text,
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: [
      [{ text: "✏️ Change Caption Footer", callback_data: "/set_footer", style: "primary" }],
      [{ text: "🔄 Reset to Default", callback_data: "/reset_footer", style: "danger" }],
      [{ text: "🔙 Back to Admin", callback_data: "/admin", style: "success" }]
    ]
  }
});
