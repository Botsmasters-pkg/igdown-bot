/*CMD
  command: _saveinsta_result
  help: Step 3: Extract download URL and send media to chat
  need_reply: false
CMD*/

var resData;
try {
  resData = JSON.parse(content);
} catch (e) {
  Bot.sendMessage("❌ Failed to parse media details. Please try again.");
  return;
}

if (!resData || resData.status !== "ok" || !resData.data) {
  Bot.sendMessage("❌ Media not found or account is private.");
  return;
}

let html = resData.data;

// Extract direct media link
let videoMatch = html.match(/href="([^"]+)"[^>]*title="Download Video"/i) ||
                 html.match(/href="([^"]+)"[^>]*class="[^"]*btn-premium[^"]*"/i) ||
                 html.match(/href="(https:\/\/[^"]+\.mp4[^"]*)"/i);

let photoMatch = html.match(/href="([^"]+)"[^>]*title="Download Photo"/i) ||
                 html.match(/href="([^"]+)"[^>]*title="Download Thumbnail"/i);

let videoUrl = videoMatch ? videoMatch[1] : null;
let photoUrl = photoMatch ? photoMatch[1] : null;

if (videoUrl) {
  Api.sendVideo({
    video: videoUrl,
    caption: "🎬 *Downloaded Successfully!*\n\nSend another link anytime.",
    parse_mode: "Markdown",
    supports_streaming: true
  });
  return;
}

if (photoUrl) {
  Api.sendPhoto({
    photo: photoUrl,
    caption: "📸 *Downloaded Successfully!*\n\nSend another link anytime.",
    parse_mode: "Markdown"
  });
  return;
}

Bot.sendMessage("❌ No downloadable media found in this Instagram link.");
