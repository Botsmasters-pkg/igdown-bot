/*CMD
  command: /get_audio
  help: Send extracted audio / MP3
  need_reply: false
CMD*/

if (!user) return;

let audioUrl = User.getProperty("last_audio_url") || User.getProperty("last_video_url");

if (!audioUrl) {
  Bot.sendMessage("❌ <b>No audio available!</b>\nPlease download a video or reel first.", { parse_mode: "HTML" });
  return;
}

let defaultFooter = "⚡ <b>Fast Instagram Downloader</b>";
let customFooter = Bot.getProperty("caption_footer") || defaultFooter;
let botUsername = (bot && bot.name) ? bot.name.replace(/^@/, "") : "InstagramDownloaderBot";
let shareText = encodeURIComponent("🔥 Fast & Free Instagram Reels Downloader Bot! Try it here:");
let shareUrl = "https://t.me/share/url?url=" + encodeURIComponent("https://t.me/" + botUsername) + "&text=" + shareText;

Bot.sendMessage("🎵 <i>Extracting audio... Please wait!</i>", { parse_mode: "HTML" });

try {
  Api.sendAudio({
    audio: audioUrl,
    caption: "🎵 <b>Audio Extracted Successfully!</b>\n━━━━━━━━━━━━━━━━━━━━━\n" + customFooter,
    parse_mode: "HTML",
    title: "Instagram Audio Track",
    performer: "@" + botUsername,
    reply_markup: {
      inline_keyboard: [
        [
          { text: "📋 Copy Caption", callback_data: "/copy_caption", style: "primary" },
          { text: "📲 Share Bot", url: shareUrl, style: "success" }
        ]
      ]
    }
  });
} catch (audioErr) {
  Api.sendMessage({
    text: 
      "🎵 <b>Audio Track Ready!</b>\n" +
      "━━━━━━━━━━━━━━━━━━━━━\n" +
      customFooter + "\n\n" +
      "<i>Telegram audio processing timed out. Click below to listen or download directly:</i>",
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [
        [{ text: "▶️ Listen / Download Audio", url: audioUrl, style: "primary" }],
        [{ text: "📲 Share Bot", url: shareUrl, style: "success" }]
      ]
    }
  });
}
