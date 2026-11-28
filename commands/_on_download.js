/*CMD
  command: _on_download
  help: Handle download API response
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
  Bot.sendMessage("❌ Failed to parse server response.");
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

Bot.sendMessage("❌ No downloadable media found in this post.");
