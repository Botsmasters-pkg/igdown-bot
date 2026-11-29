/*CMD
  command: /on_download
  help: Handle Instagram download response
  need_reply: false
CMD*/

if (typeof http_status !== "undefined" && http_status !== null) {
  var status = Number(http_status);
  if (status < 200 || status >= 300) {
    Bot.sendMessage("❌ Instagram service returned error status: " + status + ". Please try again.");
    return;
  }
}

if (!content) {
  Bot.sendMessage("❌ Empty response from Instagram server. Please try again.");
  return;
}

var data;
try {
  data = JSON.parse(content);
} catch (e) {
  // If raw HTML was returned, attempt direct video extraction
  var rawMp4 = (content || "").match(/https?:\/\/[^"'\s]+\.mp4[^"'\s]*/i);
  if (rawMp4) {
    Api.sendVideo({
      video: rawMp4[0].replace(/\\/g, ""),
      caption: "🎬 *Downloaded Successfully!*\n\n🚀 *Enjoy your video!*",
      parse_mode: "Markdown",
      supports_streaming: true
    });
    return;
  }
  Bot.sendMessage("❌ Download server is busy. Please try sending the link again.");
  return;
}

// Check if error / private message from snapvideo
if (data.mess) {
  var cleanMess = data.mess.replace(/<[^>]+>/g, " ").trim();
  Bot.sendMessage("❌ " + cleanMess);
  return;
}

if (data.error) {
  Bot.sendMessage("❌ " + data.error);
  return;
}

var videoUrl = null;
var photoUrl = null;

// Case 1: Custom API format { video: "...", image: "..." }
if (data.video || (data.data && typeof data.data === "object" && data.data.video)) {
  videoUrl = data.video || data.data.video;
}
if (data.image || (data.data && typeof data.data === "object" && data.data.image)) {
  photoUrl = data.image || data.data.image;
}

// Case 2: SnapVideo direct HTML in data.data
if (!videoUrl && typeof data.data === "string") {
  var html = data.data;

  var linkRegex = /<a\b[^>]*href=["']([^"']+)["'][^>]*title=["']([^"']+)["'][^>]*>/gi;
  var match;
  while ((match = linkRegex.exec(html)) !== null) {
    var dUrl = match[1];
    var title = match[2];
    if (dUrl.indexOf("http") === 0 && dUrl.indexOf("snapvideo.app/") === -1) {
      if (title.indexOf("Video") !== -1 && !videoUrl) {
        videoUrl = dUrl;
      } else if ((title.indexOf("Photo") !== -1 || title.indexOf("Thumbnail") !== -1) && !photoUrl) {
        photoUrl = dUrl;
      }
    }
  }

  // Fallback: any direct dl.snapcdn.app download URL
  if (!videoUrl && !photoUrl) {
    var cdnMatch = html.match(/href=["'](https?:\/\/dl\.snapcdn\.app\/get\?[^"']+)["']/i);
    if (cdnMatch) {
      videoUrl = cdnMatch[1];
    }
  }
}

// Case 3: Media array format
if (!videoUrl && !photoUrl && data.media && data.media.length > 0) {
  for (var i = 0; i < data.media.length; i++) {
    var item = data.media[i];
    if (item.type === "video" && item.url) {
      videoUrl = item.url;
      break;
    } else if (item.url) {
      photoUrl = item.url;
    }
  }
}

if (videoUrl) {
  var videoButtons = [
    [{ text: "📥 Direct Download Link", url: videoUrl }]
  ];

  Api.sendVideo({
    video: videoUrl,
    caption: "🎬 *Downloaded Successfully!*\n━━━━━━━━━━━━━━━━━━━━━\n⚡ Fast Instagram Downloader",
    parse_mode: "Markdown",
    supports_streaming: true,
    reply_markup: {
      inline_keyboard: videoButtons
    }
  });
  return;
}

if (photoUrl) {
  var photoButtons = [
    [{ text: "📥 Direct Download Link", url: photoUrl }]
  ];

  Api.sendPhoto({
    photo: photoUrl,
    caption: "📸 *Downloaded Successfully!*\n━━━━━━━━━━━━━━━━━━━━━\n⚡ Fast Instagram Downloader",
    parse_mode: "Markdown",
    reply_markup: {
      inline_keyboard: photoButtons
    }
  });
  return;
}

Bot.sendMessage("❌ No downloadable media found in this Instagram link. Make sure the post/reel is public.");
