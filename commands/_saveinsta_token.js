/*CMD
  command: _saveinsta_token
  help: Step 1: Extract SaveInsta tokens
  need_reply: false
CMD*/

let kExpMatch = (content || "").match(/k_exp\s*=\s*"([^"]+)"/);
let kTokenMatch = (content || "").match(/k_token\s*=\s*"([^"]+)"/);

if (!kExpMatch || !kTokenMatch) {
  Bot.sendMessage("❌ Download engine temporary busy. Please try sending the link again.");
  return;
}

let kExp = kExpMatch[1];
let kToken = kTokenMatch[1];
let targetUrl = User.getProperty("target_ig_url");

User.setProperty("k_exp", kExp, "string");
User.setProperty("k_token", kToken, "string");

HTTP.post({
  url: "https://saveinsta.to/api/userverify",
  headers: {
    "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
    "Origin": "https://saveinsta.to",
    "Referer": "https://saveinsta.to/en/video",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
  },
  body: "url=" + encodeURIComponent(targetUrl),
  success: "_saveinsta_verify",
  error: "_on_error"
});
