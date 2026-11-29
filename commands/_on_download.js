/*CMD
  command: /on_download
  help: Handle Instagram download response (Single video guarantee & Direct CDN)
  need_reply: false
CMD*/

let defaultUsernames = "@codevexa @TOXIC_ADMINN";
let supportUsers = Bot.getProperty("support_usernames") || defaultUsernames;
let defaultErrorMsg = "❌ <b>Download Failed</b>\nPlease try again later or send screenshot to " + supportUsers;
let customError = Bot.getProperty("custom_error_msg") || defaultErrorMsg;

// Helper to auto-delete loading progress bar message
function cleanupStatusMsg() {
  var targetChatId = (chat && chat.id) ? chat.id : User.getProperty("user_chat_id");
  if (!targetChatId && user) {
    targetChatId = user.telegramid;
  }
  if (!targetChatId) return;

  var savedId = User.getProperty("last_status_msg_id");
  var userMsgId = User.getProperty("user_last_msg_id");

  var list = [];
  if (savedId) {
    list.push(savedId);
  }
  if (userMsgId) {
    list.push(userMsgId + 1);
    list.push(userMsgId + 2);
  }

  for (var i = 0; i < list.length; i++) {
    try {
      Api.deleteMessage({
        chat_id: targetChatId,
        message_id: list[i]
      });
    } catch (e) {}
  }
  User.setProperty("last_status_msg_id", null, "integer");
  User.setProperty("download_just_completed", true, "boolean");
}

cleanupStatusMsg();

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

// Helper: extract single best link from HTML by title keyword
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

// Helper: extract photos from HTML for Photo Albums/Carousel
function extractAllPhotosFromHtml(htmlStr) {
  var items = [];
  if (!htmlStr) return items;
  var parts = htmlStr.split("<a ");
  for (var i = 1; i < parts.length; i++) {
    var chunk = parts[i].split(">")[0];
    var isPhoto = chunk.indexOf("Download Photo") !== -1 || chunk.indexOf("Download Thumbnail") !== -1;
    if (isPhoto) {
      var hrefIdx = chunk.indexOf('href="');
      var link = null;
      if (hrefIdx !== -1) {
        link = chunk.substring(hrefIdx + 6).split('"')[0];
      } else {
        var hrefSingleIdx = chunk.indexOf("href='");
        if (hrefSingleIdx !== -1) {
          link = chunk.substring(hrefSingleIdx + 6).split("'")[0];
        }
      }
      if (link && link.indexOf("http") === 0) {
        var duplicate = false;
        for (var j = 0; j < items.length; j++) {
          if (items[j] === link) {
            duplicate = true;
            break;
          }
        }
        if (!duplicate) {
          items.push(link);
        }
      }
    }
  }
  return items;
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

var singleVideoUrl = null;
var photoUrls = [];

// 1. Check custom API direct properties
if (data.video || (data.data && typeof data.data === "object" && data.data.video)) {
  singleVideoUrl = data.video || data.data.video;
}
if (data.image || (data.data && typeof data.data === "object" && data.data.image)) {
  photoUrls.push(data.image || data.data.image);
}

// 2. Check HTML: extract single best video, or photos
if (typeof data.data === "string") {
  if (!singleVideoUrl) {
    singleVideoUrl = extractLinkFromHtml(data.data, "Download Video");
  }
  if (!singleVideoUrl) {
    var candidate = findAnyLink(data.data);
    if (candidate && candidate.indexOf(".mp4") !== -1) {
      singleVideoUrl = candidate;
    }
  }
  if (!singleVideoUrl && photoUrls.length === 0) {
    photoUrls = extractAllPhotosFromHtml(data.data);
  }
}

// 3. Check media array format
if (!singleVideoUrl && photoUrls.length === 0 && data.media && data.media.length > 0) {
  for (var m = 0; m < data.media.length; m++) {
    var it = data.media[m];
    if (it && it.type === "video" && it.url && !singleVideoUrl) {
      singleVideoUrl = it.url;
      break; // Only 1 video for video posts!
    } else if (it && it.url) {
      photoUrls.push(it.url);
    }
  }
}

// ===== CASE A: SINGLE VIDEO (Guarantees EXACTLY 1 video is delivered) =====
if (singleVideoUrl) {
  // Update downloads counter
  var totalDl = Bot.getProperty("total_downloads", 0);
  Bot.setProperty("total_downloads", totalDl + 1, "integer");

  if (user) {
    var userDl = User.getProperty("downloads_count", 0);
    User.setProperty("downloads_count", userDl + 1, "integer");
  }

  var directVideo = getDirectCdnUrl(singleVideoUrl);
  try {
    Api.sendVideo({
      video: directVideo,
      supports_streaming: true
    });
    cleanupStatusMsg();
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
    cleanupStatusMsg();
    return;
  }
}

// ===== CASE B: PHOTOS / PHOTO CAROUSEL =====
if (photoUrls && photoUrls.length > 0) {
  var totalDlP = Bot.getProperty("total_downloads", 0);
  Bot.setProperty("total_downloads", totalDlP + 1, "integer");

  if (user) {
    var userDlP = User.getProperty("downloads_count", 0);
    User.setProperty("downloads_count", userDlP + 1, "integer");
  }

  for (var p = 0; p < Math.min(photoUrls.length, 10); p++) {
    var directPhoto = getDirectCdnUrl(photoUrls[p]);
    try {
      Api.sendPhoto({
        photo: directPhoto
      });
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
    }
  }
  cleanupStatusMsg();
  return;
}

Bot.sendMessage(customError, { parse_mode: "HTML" });
