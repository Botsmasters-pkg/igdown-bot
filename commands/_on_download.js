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

// Case 1: Custom API format { video: "...", image: "..." }
if (data.video || (data.data && typeof data.data === "object" && data.data.video)) {
  videoUrl = data.video || data.data.video;
}
if (data.image || (data.data && typeof data.data === "object" && data.data.image)) {
  photoUrl = data.image || data.data.image;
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
if (!videoUrl && typeof data.data === "string") {
  videoUrl = extractLinkFromHtml(data.data, "Download Video");
  photoUrl = extractLinkFromHtml(data.data, "Download Photo");
  
  if (!photoUrl) {
    photoUrl = extractLinkFromHtml(data.data, "Download Thumbnail");
  }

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

if (videoUrl) {
  try {
    Api.sendVideo({
      video: videoUrl,
      caption: "🎬 <b>Downloaded Successfully!</b>\n━━━━━━━━━━━━━━━━━━━━━\n⚡ Fast Instagram Downloader",
      parse_mode: "HTML",
      supports_streaming: true
    });
    return;
  } catch (videoErr) {
    // If Telegram server upload times out for heavy files, fallback to direct watch button
    Api.sendMessage({
      text: "🎬 <b>Video Ready!</b>\n━━━━━━━━━━━━━━━━━━━━━\nTelegram upload timed out. You can watch or download it directly below:",
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [{ text: "▶️ Watch / Download Video", url: videoUrl, style: "primary" }]
        ]
      }
    });
    return;
  }
}

if (photoUrl) {
  try {
    Api.sendPhoto({
      photo: photoUrl,
      caption: "📸 <b>Downloaded Successfully!</b>\n━━━━━━━━━━━━━━━━━━━━━\n⚡ Fast Instagram Downloader",
      parse_mode: "HTML"
    });
    return;
  } catch (photoErr) {
    Api.sendMessage({
      text: "📸 <b>Photo Ready!</b>\n━━━━━━━━━━━━━━━━━━━━━\nTelegram upload timed out. You can view or download it directly below:",
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [{ text: "🖼️ View / Download Photo", url: photoUrl, style: "primary" }]
        ]
      }
    });
    return;
  }
}

Bot.sendMessage(customError, { parse_mode: "HTML" });
