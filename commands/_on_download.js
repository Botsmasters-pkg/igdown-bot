/*CMD
  command: _on_download
  help: Handle custom API download response
  need_reply: false
CMD*/

if (!content) {
  Bot.sendMessage("❌ Empty response from server. Please try again.");
  return;
}

var data;
try {
  data = JSON.parse(content);
} catch (e) {
  // If HTML returned, try extracting mp4 link directly
  let mp4Match = (content || "").match(/https:\/\/[^"'\s]+\.mp4[^"'\s]*/i);
  if (mp4Match) {
    Api.sendVideo({
      video: mp4Match[0],
      caption: "🎬 *Downloaded Successfully!*\n\nSend another link anytime.",
      parse_mode: "Markdown",
      supports_streaming: true
    });
    return;
  }
  Bot.sendMessage("❌ Download server is busy or returned invalid response. Please try again in a few moments.");
  return;
}

if (data.error) {
  Bot.sendMessage("❌ " + data.error);
  return;
}

var videoUrl = data.video || (data.data && data.data.video) || null;
var imageUrl = data.image || (data.data && data.data.image) || null;

if (!videoUrl && !imageUrl && data.media && data.media.length > 0) {
  for (var i = 0; i < data.media.length; i++) {
    var item = data.media[i];
    if (item.type === "video" && item.url) {
      videoUrl = item.url;
      break;
    } else if (item.url) {
      imageUrl = item.url;
    }
  }
}

if (videoUrl) {
  Api.sendVideo({
    video: videoUrl,
    caption: "🎬 *Downloaded Successfully!*\n\nSend another link anytime.",
    parse_mode: "Markdown",
    supports_streaming: true
  });
  return;
}

if (imageUrl) {
  Api.sendPhoto({
    photo: imageUrl,
    caption: "📸 *Downloaded Successfully!*\n\nSend another link anytime.",
    parse_mode: "Markdown"
  });
  return;
}

Bot.sendMessage("❌ No downloadable media found in this Instagram link.");
