# 🤖 Pro Instagram Downloader Telegram Bot (100% Native Bots.Business)

A production-ready **Instagram Media Downloader Bot** built entirely for **[Bots.Business](https://bots.business/)** (BJS). 
**Zero external servers, zero Vercel hosting, and zero setup required!** Everything runs directly inside Bots.Business.

---

## ⚡ 1-Click Setup Guide

### Import Bot into Bots.Business
1. Open your bot on **[Bots.Business](https://bots.business/)**.
2. Go to **Tools** ➡️ **Git Sync**.
3. Enter repository URL:
   ```
   https://github.com/Botsmasters-pkg/igdown-bot.git
   ```
4. Click **Import from Git**. All commands will load into your bot.
5. ✅ **Done!** Send any public Instagram Reel or Post link to your bot, and it will immediately download and send the video/photo directly to you!

---

## 👑 Pro Admin Control Panel (`/admin`)

* **Primary Admin ID:** `8710308658` (Pre-configured)
* **Interactive Dashboard:** 100% button-driven navigation for all admin operations.

### 🌟 Key Features:
1. **🛠️ Maintenance Mode (ON/OFF Toggle):**
   * Turn Maintenance Mode ON with 1 click when upgrading or fixing your bot.
   * Users receive a polite maintenance notice while Admin (`8710308658`) maintains full access.
2. **📢 Public & Private Channels (Force Join):**
   * **Public Channels:** Add using `@username` (e.g. `@mychannel`).
   * **Private Channels:** Add using custom `Title | Invite_Link` (e.g. `VIP Movies | https://t.me/+AbCd123`).
   * **2x2 Grid Buttons:** Clean "Join" buttons with `style: "primary"` and `style: "success"`.
3. **💬 Customizable Error & Support Message (`/error_settings`):**
   * Default: `❌ Download Failed\nPlease try again later or send screenshot to @codevexa @TOXIC_ADMINN`
   * Quickly change support usernames or full error text directly from the Admin Panel.
4. **🎁 Instant Bot Clone / Transfer (`/41` & `/clone`):**
   * Automatically install/transfer a copy of this bot to any Bots.Business user email via `BBAdmin.installBot`.
   * Sends user stylish success message and notifies Admin with a Direct Message button!
5. **📣 Broadcast System (`/broadcast`):**
   * Background delivery to all bot users via `Bot.runAll`.
6. **📊 Database CSV Export (`/exportcsv`):**
   * One-click export of registered users (`Telegram_ID`, `Full_Name`, `Username`, `Join_Date`).
7. **⚙️ High-Speed Built-in Engine:**
   * Works natively inside Bots.Business using high-speed API engine.
   * Clean video/photo delivery with timeout-protection fallback.
   * Optional custom API support via `/setapi` if you ever want your own server.

---

## 📁 Repository Structure

```
├── bot.json                      # Bots.Business sync config
├── commands/                     # Pure BJS Bot Commands
│   ├── @.js                      # Global pre-handler (Auto-tracks all users & stats)
│   ├── _admin.js                 # /admin (Pro Admin Control Panel dashboard)
│   ├── _toggle_maintenance.js    # /toggle_maintenance (Toggle maintenance mode ON/OFF)
│   ├── _channels.js              # /channels (Channels Manager with delete buttons)
│   ├── _addchannel.js            # /addchannel (Channel type selection menu)
│   ├── _add_public_channel.js    # /add_public_channel (Smart prompt for @username or link)
│   ├── _add_private_channel.js   # /add_private_channel (Smart prompt for private invite link)
│   ├── _delchannel.js            # /delchannel (Remove channel by index/name)
│   ├── _broadcast.js             # /broadcast (Interactive broadcast announcement)
│   ├── _broadcast_item.js        # Background worker for broadcast delivery
│   ├── _exportcsv.js             # /exportcsv (Export users as CSV)
│   ├── _error_settings.js        # /error_settings (Custom error message configuration)
│   ├── _set_support_user.js      # /set_support_user (Quickly change support @usernames)
│   ├── _set_error_msg.js         # /set_error_msg (Interactive full error message changer)
│   ├── _reset_error_msg.js       # /reset_error_msg (Reset error message to default)
│   ├── _api_settings.js          # /api_settings (API management panel)
│   ├── _setapi.js                # /setapi (Interactive API URL changer)
│   ├── _resetapi.js              # /resetapi (Reset to built-in native engine)
│   ├── _cancel.js                # /cancel (Cancel active input prompt)
│   ├── _setadmin.js              # /setadmin (Transfer Admin rights)
│   ├── _start.js                 # /start (Welcome menu with dynamic Admin button)
│   ├── _help.js                  # /help (User guide)
│   ├── _about.js                 # /about (Bot info)
│   ├── _41.js                    # /41 (Instant bot clone to user email via BBAdmin)
│   ├── _clone.js                 # /clone (Alias for /41)
│   ├── _verify_join.js           # /verify_join (Channel verification button handler)
│   ├── fallback.js               # * (Instagram link detector & 2x2 channel checker)
│   ├── _on_download.js           # Built-in engine callback: sends clean video or photo to user
│   └── _on_error.js              # Network error handler with custom support message
├── .gitignore
├── LICENSE
└── README.md
```
