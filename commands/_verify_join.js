/*CMD
  command: /verify_join
  help: Verify channel subscription and continue download
  need_reply: false
CMD*/

User.setProperty("channel_verified", true, "boolean");

let pending = User.getProperty("pending_link");

if (pending) {
  Bot.sendMessage("✅ *Verification Successful!*\n\n⏳ *Downloading your Instagram media now...*");

  let cleanUrl = pending.split("?")[0];
  let customApi = Bot.getProperty("API_URL");

  if (customApi && customApi !== "default" && customApi !== "builtin") {
    let sep = customApi.indexOf("?") === -1 ? "?url=" : "&url=";
    HTTP.get({
      url: customApi + sep + encodeURIComponent(cleanUrl),
      success: "/on_download",
      error: "/on_error"
    });
  } else {
    HTTP.post({
      url: "https://snapvideo.app/api/ajaxSearch",
      headers: {
        "accept": "application/json, text/javascript, */*; q=0.01",
        "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
        "origin": "https://snapvideo.app",
        "referer": "https://snapvideo.app/en",
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
        "x-requested-with": "XMLHttpRequest"
      },
      body: "q=" + encodeURIComponent(cleanUrl) + "&t=media&lang=en",
      success: "/on_download",
      error: "/on_error"
    });
  }

  User.setProperty("pending_link", null, "string");
} else {
  Bot.sendMessage("✅ *Channel Verified!* You can now send any Instagram link to download.");
}
