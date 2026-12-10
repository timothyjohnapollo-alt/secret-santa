# 🎅 Secret Santa: Pinoy Edition

A simple website with no database to set up. Everything is saved in Netlify's built-in storage.

```
public/index.html            → the page everyone uses
public/admin.html            → your admin page (yoursite.netlify.app/admin)
public/background.js         → ✏️ background photos, captions and the BREAKING ticker (edit this one)
public/photos/               → put your background images here
public/style.css, fun.js     → design and animations
netlify/functions/api.mjs    → the backend (pairing, saving, security)
```

## Put it online (about 5 minutes, no coding)

1. **GitHub:** create a new repository. Click **"uploading an existing file"**, drag in **everything inside this folder**, then click **Commit**.
2. **Netlify:** go to **Add new site → Import an existing project → GitHub** and pick the repository. Leave every setting as it is and click **Deploy**.
3. **Set your admin password:** go to **Site configuration → Environment variables → Add a variable**.
   - Key: `ADMIN_PASSWORD`
   - Value: your password
   - Save, then go to **Deploys → Trigger deploy → Deploy site**.

Done! Share `https://yoursite.netlify.app` and keep `/admin` for yourself.

## Test it first

1. Open `/admin` and log in.
2. In **🧪 Test Mode**, click **Add test people**.
3. Click **SHUFFLE NA!**
4. Click **Open public page**. Enter `TEST Bibingka` and the email `test@test.com`, then click **REVEAL MY PERSON!**
5. Tick **👁 Show pairings** on the admin page to check the result matches.
6. **Undo shuffle** and shuffle again as many times as you like.
7. When you're done, click **🧹 Remove all test people** to go back to a clean start.

## How it works
- People sign up with a **codename + email**. Only you see emails.
- You click **SHUFFLE** once everyone has joined. Everyone gets exactly one partner, nobody gets themselves, and sign-ups close.
- People reveal with **codename + email**. They only ever see their partner's codename. Revealing again shows the same person.
- 5 wrong emails in a row locks that codename. Click **Unlock** in admin to let them try again.
- **Undo shuffle** keeps everyone and lets you reshuffle. **Delete everyone** starts completely fresh.

## Change the background photos
1. Put your image in `public/photos/` (jpg, png, webp or gif; under ~500 KB loads fastest).
2. Open `public/background.js` and add a line to `PHOTOS`:
   ```js
   { photo: 'my-picture.jpg', caption: 'Si Boss, **kapatid ni Bonus**, dumating na 🎉' },
   ```
   Words between `**` get the yellow highlight.
3. Delete the `sample-…` lines you don't want.
4. Commit to GitHub, and Netlify updates on its own.

If a file name is misspelled, that card shows an emoji instead, so nothing breaks.
