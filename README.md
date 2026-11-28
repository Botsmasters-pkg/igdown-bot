# 🤖 Pro Instagram Downloader Telegram Bot (Bots.Business)

A production-grade, button-driven **Instagram Media Downloader Bot** built for **[Bots.Business](https://bots.business/)** (BJS). Features a full **Pro Admin Control Panel**, **Public & Private Channel Force-Join Protection**, **Broadcast System**, and **User CSV Export**.

---

## 👑 Pro Admin Control Panel (`/admin`)

* **Primary Admin ID:** `8710308658` (Hardcoded & pre-configured)
* **Interactive Dashboard:** 100% button-driven navigation for all admin operations.

### 🌟 Key Features:

1. **📢 Public & Private Channels (Force Join):**
   * **Public Channels:** Add using `@username` (e.g. `@mychannel`).
   * **Private Channels:** Add using custom `Title | Invite_Link` (e.g. `VIP Movies | https://t.me/+AbCd123`).
   * **Dynamic Buttons:** When users download media, the bot displays custom buttons for each channel (`📢 Join @channel` or `🔒 Join VIP Channel`) and unlocks downloads only after joining!
   * **One-Click Delete:** Delete any channel directly from inline buttons in `/channels`.

2. **📣 Broadcast System (`/broadcast`):**
   * Interactive prompt: tap Broadcast, type your message, and it delivers in the background to all users via `Bot.runAll`.

3. **📊 Database CSV Export (`/exportcsv`):**
   * One-click export of registered users (`Telegram_ID`, `Full_Name`, `Username`, `Join_Date`).

4. **⚙️ API Settings (`/api_settings`):**
   * View live status and change download backend directly via `/setapi`.

---

## 📁 Repository Structure

```
├── bot.json                      # Bots.Business sync config
├── commands/                     # Pure BJS Bot Commands
│   ├── @.js                      # Global pre-handler (Auto-tracks all users & stats)
│   ├── _admin.js                 # /admin (Pro Admin Control Panel dashboard)
│   ├── _channels.js              # /channels (Channels Manager with delete buttons)
│   ├── _addchannel.js            # /addchannel (Channel type selection menu)
│   ├── _add_public_channel.js    # /add_public_channel (Interactive prompt for @username)
│   ├── _add_private_channel.js   # /add_private_channel (Interactive prompt for Title | Link)
│   ├── _delchannel.js            # /delchannel (Remove channel by index/name)
│   ├── _broadcast.js             # /broadcast (Interactive broadcast announcement)
│   ├── _broadcast_item.js        # Background worker for broadcast delivery
│   ├── _exportcsv.js             # /exportcsv (Export users as CSV)
│   ├── _api_settings.js          # /api_settings (API management panel)
│   ├── _setapi.js                # /setapi (Interactive API URL changer)
│   ├── _cancel.js                # /cancel (Cancel active input prompt)
│   ├── _setadmin.js              # /setadmin (Transfer Admin rights)
│   ├── _start.js                 # /start (Welcome menu with dynamic Admin button)
│   ├── _help.js                  # /help (User guide)
│   ├── _about.js                 # /about (Bot info)
│   ├── _verify_join.js           # /verify_join (Channel verification button handler)
│   ├── fallback.js               # * (Instagram link detector & channel checker)
│   ├── _on_download.js           # API callback: sends video or photo to user
│   └── _on_error.js              # Network error handler
├── .gitignore
├── LICENSE
└── README.md
```

---

## 🚀 How to Import into Bots.Business

1. Open your bot on **[Bots.Business](https://bots.business/)**.
2. Go to **Tools** ➡️ **Git Sync**.
3. Enter repository URL:
   ```
   https://github.com/Botsmasters-pkg/igdown-bot.git
   ```
4. Click **Import from Git**.
5. All 21 commands will automatically appear in your bot!
