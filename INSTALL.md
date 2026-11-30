# Installing fb-ad-disable

There are three ways to run the same script, `fb-ad-disable.js`. The Chrome extension is the most convenient: a full run moves between `www.facebook.com` and `accountscenter.facebook.com`, and only the extension and the userscript carry on through those page loads without your help.

| | Chrome extension | Userscript | DevTools console |
| --- | --- | --- | --- |
| Install | Load the release zip (or from the Chrome Web Store, once published) | Tampermonkey or Violentmonkey | Nothing to install |
| Opens with | The toolbar icon | The userscript manager's menu | Pasting the script |
| Survives page loads | Yes | Yes | No: run it again after each one |
| Updates | Load the newer zip | Install the newer file | Paste the newer file |
| Best for | Everything | Everything | One task at a time |

Before your first run, read [Before you start](README.md#before-you-start): set Facebook to English (US), and tick **Dry run** the first time.

## Option 1: Chrome extension (recommended)

### From the Chrome Web Store

The extension is not published on the Chrome Web Store yet. When it is, its page will be linked here and in the README: click **Add to Chrome**, then continue from step 5 below. [STORE_LISTING.md](STORE_LISTING.md) has what the listing needs.

### From a release (load unpacked)

1. From the [latest release](https://github.com/privaterra/fb-ad-disable/releases/latest), download `fb-ad-disable-<version>.zip`, and if you like [check it](#checking-a-download).
2. Unzip it into a folder you will keep. Chrome loads the extension from that folder each time it starts, so do not delete it.
3. In Chrome, open `chrome://extensions` and turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the folder that contains `manifest.json`.
5. Pin the extension (puzzle-piece icon → pin), so its shield icon stays in the toolbar.
6. Open [facebook.com](https://www.facebook.com) and make sure you are logged in.
7. Click the **FB Ad Disable** icon. The menu appears at the top right of the page. (Clicked on any other site, the icon opens Facebook's settings first, then the menu.)
8. Choose your tasks and privacy level, tick **Dry run** the first time, and press **Start**.
9. Leave the tab in the foreground and do not click in it until the report appears. A full run takes a few minutes; longer the first time, when there are many advertisers and ad topics.

Chrome may show a banner about extensions in developer mode when it starts. That is normal for an extension loaded this way.

To try the next version before it is released, clone the `dev` branch and load that folder instead.

### Permissions it asks for

| Permission | Why |
| --- | --- |
| Read and change your data on `facebook.com` (www, web and accountscenter only) | To work through Facebook's settings pages. It runs on no other site. |
| Storage | To keep the run in progress, the processed advertisers and topics, the run history and your options, in your browser only. |
| Active tab and scripting | To load the script into a Facebook tab that was already open when the extension was installed. |

Nothing is sent anywhere: see the [privacy policy](PRIVACY.md).

## Option 2: Userscript (Tampermonkey or Violentmonkey)

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/) in Chrome.
2. Open [`fb-ad-disable.user.js` from the latest release](https://github.com/privaterra/fb-ad-disable/releases/latest/download/fb-ad-disable.user.js) and confirm when the manager offers to install it. (Or: manager icon → **Create a new script**, delete the template, paste the whole content of `fb-ad-disable.js`, and save.)
3. Open [facebook.com](https://www.facebook.com), logged in.
4. Manager icon → **Open FB Ad Disable**.
5. Choose your options and press **Start**.

The userscript does not update by itself. Install the newer file from a later release when you want it.

## Option 3: Paste into the DevTools console (nothing to install)

1. Open [facebook.com](https://www.facebook.com), logged in.
2. Press `F12` (or `Ctrl+Shift+J`; on a Mac `Cmd+Option+J`) and select the **Console** tab.
3. Chrome blocks pasting into the console the first time: type `allow pasting` and press Enter. Facebook also prints a warning there about pasting code you do not understand. That warning is sound advice in general: read `fb-ad-disable.js` before you paste it.
4. Paste the whole content of `fb-ad-disable.js` and press Enter. The menu appears.
5. Choose your options and press **Start**.
6. **When the page reloads, the menu disappears**, because a pasted script does not survive a page load. Press `↑` then Enter in the console (or paste again) and the run continues where it stopped. When the run has just moved between Facebook's two sites, the menu asks first: click **Resume it**. Repeat until the report appears.

To avoid pasting each time, save the script once under **Sources → Snippets → New snippet** and run it with `Ctrl+Enter`.

Console mode suits a single task, such as *Disable list-based advertisers*, which stays on one page. For a full run, use the extension.

## Updating

| Installed as | To update |
| --- | --- |
| Extension from a release | Download the newer zip, unzip it over the same folder (or into a new one and load that instead), then click the reload arrow on the extension's card in `chrome://extensions`. |
| Extension from the Chrome Web Store | Chrome updates it by itself. |
| Userscript | Install `fb-ad-disable.user.js` from the newer release. |
| Console | Paste the newer `fb-ad-disable.js`. |

Your remembered advertisers, topics, history and options are kept across updates, because they are stored in the browser, not in the folder. To move them to another browser, use **Export to file** in the menu, then **Import from file** in the other browser.

## Uninstalling and removing your data

- **Extension:** `chrome://extensions` → **Remove**. This also deletes everything it stored. To keep a copy first, click **Export to file** in the menu.
- **Userscript:** delete the script in Tampermonkey or Violentmonkey. Its stored values go with it.
- **Console:** the data is in Facebook's own site storage. Click **Forget them** in the menu to clear the database, or clear site data for facebook.com in Chrome's settings.

To clear only the database of processed advertisers and topics, without uninstalling, click **Forget them** in the menu.

## Checking a download

Each release has `SHA256SUMS.txt`. Put it in the same folder as the files you downloaded and run:

```bash
sha256sum -c SHA256SUMS.txt
```

On a Mac, use `shasum -a 256 -c SHA256SUMS.txt`. Each file should say `OK`. The files are built from the tagged commit by the Release workflow, after the tests pass.
