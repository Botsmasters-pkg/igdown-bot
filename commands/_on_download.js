/*CMD
  command: /on_download
  help: Handle Instagram download response
  need_reply: false
CMD*/

let defaultUsernames = "@codevexa @TOXIC_ADMINN";
let supportUsers = Bot.getProperty("support_usernames") || defaultUsernames;
let defaultErrorMsg = "❌ <b>Download Failed</b>\nPlease try again later or send screenshot to " + supportUsers;
let customError = Bot.getProperty("custom_error_msg") || defaultErrorMsg;

if (typeof http_status !== "undefined" && http_status !== null) {
  var status = Number(http_status);
  if (status < 200 || status >= 300) {
    Bot.sendMessage(customError, { parse_mode: "HTML" });
    return;
  }
}

if (!content) {
  Bot.sendMessage(customError, { parse_mode: "HTML" });
  return;
}

var data;
try {
  data = JSON.parse(content);
} catch (e) {
  Bot.sendMessage(customError, { parse_mode: "HTML" });
  return;
}

// Check if error or private message from snapvideo
if (data.mess) {
  var cleanMess = String(data.mess);
  while (cleanMess.indexOf("<") !== -1 && cleanMess.indexOf(">") !== -1) {
    var start = cleanMess.indexOf("<");
    var end = cleanMess.indexOf(">");
    if (end > start) {
      cleanMess = cleanMess.substring(0, start) + cleanMess.substring(end + 1);
    } else {
      break;
    }
  }
  cleanMess = cleanMess.trim();
  Bot.sendMessage("❌ " + cleanMess + "\n\n" + customError, { parse_mode: "HTML" });
  return;
}

if (data.error) {
  Bot.sendMessage("❌ " + data.error + "\n\n" + customError, { parse_mode: "HTML" });
  return;
}

var videoUrl = null;
var photoUrl = null;
var audioUrl = null;
var reelCaption = null;

// Case 1: Custom API format { video: "...", image: "...", caption: "..." }
if (data.video || (data.data && typeof data.data === "object" && data.data.video)) {
  videoUrl = data.video || data.data.video;
}
if (data.image || (data.data && typeof data.data === "object" && data.data.image)) {
  photoUrl = data.image || data.data.image;
}
if (data.audio || (data.data && typeof data.data === "object" && data.data.audio)) {
  audioUrl = data.audio || data.data.audio;
}
if (data.caption || data.title || data.description) {
  reelCaption = data.caption || data.title || data.description;
} else if (data.data && typeof data.data === "object") {
  reelCaption = data.data.caption || data.data.title || data.data.description;
}

// Helper: extract link from HTML by title keyword
function extractLinkFromHtml(htmlStr, titleKeyword) {
  if (!htmlStr) return null;
  var parts = htmlStr.split("<a ");
  for (var i = 1; i < parts.length; i++) {
    var chunk = parts[i].split(">")[0];
    if (chunk.indexOf(titleKeyword) !== -1) {
      var hrefIdx = chunk.indexOf('href="');
      if (hrefIdx !== -1) {
        return chunk.substring(hrefIdx + 6).split('"')[0];
      }
      var hrefSingleIdx = chunk.indexOf("href='");
      if (hrefSingleIdx !== -1) {
        return chunk.substring(hrefSingleIdx + 6).split("'")[0];
      }
    }
  }
  return null;
}

// Helper: extract caption from HTML
function extractCaptionFromHtml(htmlStr) {
  if (!htmlStr) return null;
  var markers = ['class="video-des">', 'class="desc">', 'class="caption">', 'class="video-description">', 'class="thumbnail-title">', 'class="item-title">'];
  for (var i = 0; i < markers.length; i++) {
    var marker = markers[i];
    var idx = htmlStr.indexOf(marker);
    if (idx !== -1) {
      var raw = htmlStr.substring(idx + marker.length);
      var endIdx = raw.indexOf("</");
      if (endIdx !== -1) {
        var cap = raw.substring(0, endIdx);
        while (cap.indexOf("<") !== -1 && cap.indexOf(">") !== -1) {
          var s = cap.indexOf("<");
          var e = cap.indexOf(">");
          if (e > s) {
            cap = cap.substring(0, s) + cap.substring(e + 1);
          } else {
            break;
          }
        }
        cap = cap.trim();
        if (cap.length > 0) return cap;
      }
    }
  }
  return null;
}

// Helper: fallback to find any download link
function findAnyLink(htmlStr) {
  if (!htmlStr) return null;
  var parts = htmlStr.split('href="');
  for (var i = 1; i < parts.length; i++) {
    var link = parts[i].split('"')[0];
    if (link.indexOf("dl.snapcdn.app") !== -1 || link.indexOf(".mp4") !== -1) {
      return link;
    }
  }
  return null;
}

// Case 2: SnapVideo direct HTML in data.data
if (typeof data.data === "string") {
  if (!videoUrl) videoUrl = extractLinkFromHtml(data.data, "Download Video");
  if (!photoUrl) photoUrl = extractLinkFromHtml(data.data, "Download Photo");
  if (!photoUrl) photoUrl = extractLinkFromHtml(data.data, "Download Thumbnail");
  if (!audioUrl) audioUrl = extractLinkFromHtml(data.data, "Audio") || extractLinkFromHtml(data.data, "Download MP3") || extractLinkFromHtml(data.data, "Download Audio");
  if (!reelCaption) reelCaption = extractCaptionFromHtml(data.data);

  if (!videoUrl && !photoUrl) {
    videoUrl = findAnyLink(data.data);
  }
}

// Case 3: Media array format
if (!videoUrl && !photoUrl && data.media && data.media.length > 0) {
  for (var m = 0; m < data.media.length; m++) {
    var item = data.media[m];
    if (item.type === "video" && item.url) {
      videoUrl = item.url;
      break;
    } else if (item.url) {
      photoUrl = item.url;
    }
  }
}

// Store media info for user-interactive commands (/get_audio, /copy_caption)
if (user) {
  if (videoUrl) {
    User.setProperty("last_video_url", videoUrl, "string");
  }
  if (audioUrl) {
    User.setProperty("last_audio_url", audioUrl, "string");
  } else if (videoUrl) {
    User.setProperty("last_audio_url", videoUrl, "string");
  }
  if (reelCaption && reelCaption.trim().length > 0) {
    User.setProperty("last_caption", reelCaption.trim(), "string");
  } else {
    User.setProperty("last_caption", "No description or caption was provided for this Instagram post.", "string");
  }
}

// Footer & Share configuration
var defaultFooter = "⚡ <b>Fast Instagram Downloader</b>";
var customFooter = Bot.getProperty("caption_footer") || defaultFooter;

var botUsername = (bot && bot.name) ? bot.name.replace(/^@/, "") : "InstagramDownloaderBot";
var shareText = encodeURIComponent("🔥 Fast & Free Instagram Reels Downloader Bot! Try it here:");
var shareUrl = "https://t.me/share/url?url=" + encodeURIComponent("https://t.me/" + botUsername) + "&text=" + shareText;

var videoKeyboard = [
  [{ text: "🎵 Download Audio (MP3)", callback_data: "/get_audio", style: "primary" }],
  [
    { text: "📋 Copy Caption", callback_data: "/copy_caption", style: "primary" },
    { text: "📲 Share Bot", url: shareUrl, style: "success" }
  ]
];

var photoKeyboard = [
  [
    { text: "📋 Copy Caption", callback_data: "/copy_caption", style: "primary" },
    { text: "📲 Share Bot", url: shareUrl, style: "success" }
  ]
];

if (videoUrl) {
  try {
    Api.sendVideo({
      video: videoUrl,
      caption: "🎬 <b>Downloaded Successfully!</b>\n━━━━━━━━━━━━━━━━━━━━━\n" + customFooter,
      parse_mode: "HTML",
      supports_streaming: true,
      reply_markup: {
        inline_keyboard: videoKeyboard
      }
    });
    return;
  } catch (videoErr) {
    var fallbackKeyboard = [
      [{ text: "▶️ Watch / Download Video", url: videoUrl, style: "primary" }],
      [{ text: "🎵 Download Audio (MP3)", callback_data: "/get_audio", style: "primary" }],
      [
        { text: "📋 Copy Caption", callback_data: "/copy_caption", style: "primary" },
        { text: "📲 Share Bot", url: shareUrl, style: "success" }
      ]
    ];

    Api.sendMessage({
      text: "🎬 <b>Video Ready!</b>\n━━━━━━━━━━━━━━━━━━━━━\n" + customFooter + "\n\n<i>Telegram upload timed out. You can watch or download it directly below:</i>",
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: fallbackKeyboard
      }
    });
    return;
  }
}

if (photoUrl) {
  try {
    Api.sendPhoto({
      photo: photoUrl,
      caption: "📸 <b>Downloaded Successfully!</b>\n━━━━━━━━━━━━━━━━━━━━━\n" + customFooter,
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: photoKeyboard
      }
    });
    return;
  } catch (photoErr) {
    var fallbackPhotoKeyboard = [
      [{ text: "🖼️ View / Download Photo", url: photoUrl, style: "primary" }],
      [
        { text: "📋 Copy Caption", callback_data: "/copy_caption", style: "primary" },
        { text: "📲 Share Bot", url: shareUrl, style: "success" }
      ]
    ];

    Api.sendMessage({
      text: "📸 <b>Photo Ready!</b>\n━━━━━━━━━━━━━━━━━━━━━\n" + customFooter + "\n\n<i>Telegram upload timed out. You can view or download it directly below:</i>",
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: fallbackPhotoKeyboard
      }
    });
    return;
  }
}

Bot.sendMessage(customError, { parse_mode: "HTML" });
