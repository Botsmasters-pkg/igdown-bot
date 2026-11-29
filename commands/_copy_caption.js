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

Api.sendMessage({
  text: 
    "📋 <b>REEL / POST CAPTION</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━━\n\n" +
    "<code>" + escapeHtml(caption) + "</code>\n\n" +
    "💡 <i>Tap on the text above to copy instantly!</i>",
  parse_mode: "HTML"
});
