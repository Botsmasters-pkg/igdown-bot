/*CMD
  command: /copy_caption
  help: View and 1-tap copy reel/post caption
  need_reply: false
CMD*/

if (!user) return;

function escapeHtml(str) {
  if (!str) return "";
  return str.toString()
    .split("&").join("&amp;")
    .split("<").join("&lt;")
    .split(">").join("&gt;");
}

let caption = User.getProperty("last_caption");

if (!caption || caption.trim() === "") {
  caption = "No description or caption was provided for this post.";
}

let botUsername = (bot && bot.name) ? bot.name.replace(/^@/, "") : "InstagramDownloaderBot";
let shareText = encodeURIComponent("🔥 Fast & Free Instagram Reels Downloader Bot! Try it here:");
let shareUrl = "https://t.me/share/url?url=" + encodeURIComponent("https://t.me/" + botUsername) + "&text=" + shareText;

Api.sendMessage({
  text: 
    "📋 <b>REEL / POST CAPTION</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━━\n\n" +
    "<code>" + escapeHtml(caption) + "</code>\n\n" +
    "💡 <i>Tap on the box above to copy instantly!</i>",
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: [
      [{ text: "📲 Share Bot with Friends", url: shareUrl, style: "success" }]
    ]
  }
});
