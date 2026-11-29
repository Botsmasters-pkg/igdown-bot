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
  Bot.sendMessage("ℹ️ <b>No caption found for this post.</b>", { parse_mode: "HTML" });
  return;
}

let lastVideo = User.getProperty("last_video_url");
let lastPhoto = User.getProperty("last_photo_url");
let mediaUrl = lastVideo || lastPhoto;

let keyboard = [];
if (mediaUrl) {
  let shareText = lastVideo ? "🎬 Watch this video:" : "📸 View this photo:";
  let shareMediaUrl = "https://t.me/share/url?url=" + encodeURIComponent(mediaUrl) + "&text=" + encodeURIComponent(shareText);
  keyboard.push([{ text: lastVideo ? "📤 Share Video" : "📤 Share Photo", url: shareMediaUrl, style: "success" }]);
}

let params = {
  text: 
    "📋 <b>REEL / POST CAPTION</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━━\n\n" +
    "<code>" + escapeHtml(caption) + "</code>\n\n" +
    "💡 <i>Tap on the text above to copy instantly!</i>",
  parse_mode: "HTML"
};

if (keyboard.length > 0) {
  params.reply_markup = { inline_keyboard: keyboard };
}

Api.sendMessage(params);
