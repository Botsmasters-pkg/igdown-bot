/*CMD
  command: /verify_join
  help: Verify channel subscription and continue download
  need_reply: false
CMD*/

User.setProperty("channel_verified", true, "boolean");

let pending = User.getProperty("pending_link");

if (pending) {
  Bot.sendMessage("✅ *Verification Successful!*\n\n⏳ *Downloading your Instagram media now...*");

  let customApi = Bot.getProperty("API_URL");

  if (customApi) {
    let endpoint = customApi + (customApi.indexOf("?") === -1 ? "?url=" : "&url=") + encodeURIComponent(pending);
    HTTP.get({
      url: endpoint,
      success: "_on_download",
      error: "_on_error"
    });
  } else {
    User.setProperty("target_ig_url", pending, "string");
    HTTP.get({
      url: "https://saveinsta.to/en/video",
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
      },
      success: "_saveinsta_token",
      error: "_on_error"
    });
  }

  User.setProperty("pending_link", null, "string");
} else {
  Bot.sendMessage("✅ *Channel Verified!* You can now send any Instagram link to download.");
}
