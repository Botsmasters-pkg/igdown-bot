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
if (typeof data.data === "string") {
  if (!videoUrl) videoUrl = extractLinkFromHtml(data.data, "Download Video");
  if (!photoUrl) photoUrl = extractLinkFromHtml(data.data, "Download Photo");
  if (!photoUrl) photoUrl = extractLinkFromHtml(data.data, "Download Thumbnail");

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

// Pure JS Base64 decoder (No regex, safe from Git Sync errors)
function decodeBase64(input) {
  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
  var str = String(input);
  while (str.charAt(str.length - 1) === "=") {
    str = str.substring(0, str.length - 1);
  }
  var output = "";
  if (str.length % 4 === 1) return "";
  for (var bc = 0, bs, buffer, idx = 0; buffer = str.charAt(idx++); ~buffer && (bs = bc % 4 ? bs * 64 + buffer : buffer, bc++ % 4) ? output += String.fromCharCode(255 & bs >> (-2 * bc & 6)) : 0) {
    buffer = chars.indexOf(buffer);
  }
  return output;
}

// Direct Instagram CDN resolver (Bypasses slow proxy and eliminates Net::ReadTimeout)
function getDirectCdnUrl(url) {
  if (!url || typeof url !== "string") return url;
  if (url.indexOf("token=") !== -1) {
    try {
      var token = url.split("token=")[1].split("&")[0];
      var parts = token.split(".");
      if (parts.length >= 2) {
        var payload = parts[1];
        payload = payload.split("-").join("+").split("_").join("/");
        while (payload.length % 4 !== 0) {
          payload += "=";
        }
        var decoded = decodeBase64(payload);
        if (decoded && decoded.indexOf('"url"') !== -1) {
          var parsed = JSON.parse(decoded);
          if (parsed && parsed.url) {
            return parsed.url;
          }
        }
      }
    } catch (e) {}
  }
  return url;
}

if (videoUrl) {
  var directVideo = getDirectCdnUrl(videoUrl);
  try {
    Api.sendVideo({
      video: directVideo,
      supports_streaming: true
    });
    return;
  } catch (videoErr) {
    Api.sendMessage({
      text: "🎬 <b>Video Ready!</b>\n━━━━━━━━━━━━━━━━━━━━━\n<i>Telegram upload timed out. You can watch or download it directly below:</i>",
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [{ text: "▶️ Watch / Download Video", url: directVideo, style: "primary" }]
        ]
      }
    });
    return;
  }
}

if (photoUrl) {
  var directPhoto = getDirectCdnUrl(photoUrl);
  try {
    Api.sendPhoto({
      photo: directPhoto
    });
    return;
  } catch (photoErr) {
    Api.sendMessage({
      text: "📸 <b>Photo Ready!</b>\n━━━━━━━━━━━━━━━━━━━━━\n<i>Telegram upload timed out. You can view or download it directly below:</i>",
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [{ text: "🖼️ View / Download Photo", url: directPhoto, style: "primary" }]
        ]
      }
    });
    return;
  }
}

Bot.sendMessage(customError, { parse_mode: "HTML" });
