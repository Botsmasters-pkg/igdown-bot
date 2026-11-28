# 🤖 Advanced Instagram Downloader Telegram Bot (Bots.Business)

A full-featured, high-speed **Instagram Media Downloader Bot** built for **[Bots.Business](https://bots.business/)** (BJS) with an integrated **Admin Panel**, **Mandatory Channel System (Force Join)**, **Broadcast System**, and **User Database CSV Export**.

---

## 📁 Repository Structure

```
├── bot.json                 # Bots.Business Sync Config
├── commands/                # Pure BJS Bot Commands
│   ├── @.js                 # Global pre-handler (Auto-tracks all users & stats)
│   ├── _start.js            # /start (Welcome menu with dynamic Admin button)
│   ├── _help.js             # /help (User guide)
│   ├── _about.js            # /about (Bot info)
│   ├── _admin.js            # /admin (Admin Control Panel dashboard)
│   ├── _setadmin.js         # /setadmin (Set/transfer Admin ID)
│   ├── _channels.js         # /channels (List all connected channels)
│   ├── _addchannel.js       # /addchannel (Add mandatory channel)
│   ├── _delchannel.js       # /delchannel (Remove mandatory channel)
│   ├── _broadcast.js        # /broadcast (Mass announcement to all bot users)
│   ├── _broadcast_item.js   # Background worker for broadcast delivery
│   ├── _exportcsv.js        # /exportcsv (Export all user data as CSV)
│   ├── _setapi.js           # /setapi (Configure custom download API URL)
│   ├── _verify_join.js      # /verify_join (Channel verification button handler)
│   ├── fallback.js          # * (Catches Instagram links, checks channels, triggers download)
│   ├── _on_download.js      # API callback: sends video or photo to user
│   └── _on_error.js         # Network & timeout error handler
├── .gitignore
├── LICENSE
└── README.md
```

---

## 👑 Admin Panel Features (`/admin`)

The first person who runs `/admin` is automatically set as the primary Bot Admin!

### 1. 📢 Channel Management (Force Join)
Force users to join your channels before they can download any media:
* `/addchannel @yourchannel` - Add a mandatory channel.
* `/delchannel @yourchannel` - Remove a channel.
* `/channels` - View all active channels with quick remove buttons.

### 2. 📣 Broadcast System
Send notifications or announcements to all registered bot users at once:
* `/broadcast Hello everyone! Our bot has been updated with faster download speeds.`
* Uses native `Bot.runAll` background processing for reliable delivery.

### 3. 📊 CSV Export (`/exportcsv`)
Export your entire user database in clean CSV format directly inside Telegram:
* Includes: `Telegram_ID`, `Full_Name`, `Username`, and `Join_Date`.

### 4. ⚙️ Admin & API Configuration
* `/setadmin TELEGRAM_ID` - Transfer admin rights to another Telegram ID.
* `/setapi https://your-api.com` - Switch the underlying download API.

---

## 🚀 How to Import into Bots.Business

### Step 1: Push to your GitHub Repository
```bash
git init
git add .
git commit -m "Advanced Instagram Downloader Bot with Admin Panel"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main --force
```

### Step 2: Sync in Bots.Business
1. Log in to [Bots.Business](https://bots.business/) and select your Bot.
2. Go to **Tools** ➡️ **Git Sync**.
3. Paste your GitHub repository URL.
4. Click **Import from Git**.
5. ✅ All commands will be automatically loaded into your bot!
