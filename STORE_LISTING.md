# Chrome Web Store listing

Everything the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole) asks for, ready to copy, tab by tab. It matches version 1.8.1.

Keep this file, [PRIVACY.md](PRIVACY.md) and the dashboard in step: Google treats a difference between the privacy policy, the dashboard's disclosures and what the extension does as a policy violation.

## Before you submit

- [ ] A Chrome Web Store developer account (one-time registration fee, 2-step verification on the Google account, a verified contact email, and the trader / non-trader declaration in the account settings).
- [ ] This version merged into `main`, so that the privacy policy URL below opens the published policy.
- [ ] The package built: `npm run build` writes `dist/fb-ad-disable-<version>.zip`. Or download that zip from the [release](https://github.com/privaterra/fb-ad-disable/releases/latest).
- [ ] The images in `store/` up to date: `npm run store-assets` draws them again from the current script.

Then: Dashboard → **Add new item** → upload the zip → fill in the tabs below → **Submit for review**.

## Package

`dist/fb-ad-disable-1.8.1.zip`, built by `npm run build`. It holds only what the extension uses:

| File | Purpose |
| --- | --- |
| `manifest.json` | Manifest V3. Name, version, permissions, content script matches, icons. |
| `background.js` | Service worker: the toolbar icon opens the menu. |
| `fb-ad-disable.js` | The script (the content script). |
| `icons/icon-16.png`, `icon-32.png`, `icon-48.png`, `icon-128.png` | Extension and toolbar icons. |
| `LICENSE`, `README.md`, `PRIVACY.md` | Licence, documentation, privacy policy. |

No minified, obfuscated or remotely loaded code: the reviewer sees the same `fb-ad-disable.js` as this repository.

## Store listing tab

### Product details

**Item name** (from `manifest.json`, at most 75 characters):

```text
FB Ad Disable & Privacy Hardener
```

> **Trademark risk.** "FB" is Meta's trademark, and the store's policies forbid a name that suggests the item comes from, or is endorsed by, another company. Listings that name a site descriptively, with "for", are common and are less likely to be questioned. If the review objects to the name, change `name` in `manifest.json` to, for example, `Ad Disable & Privacy Hardener for Facebook` (42 characters), rebuild, and upload again. The description already says the extension is not affiliated with Meta.

**Summary** (from `manifest.json` `description`, at most 132 characters):

```text
Opt out of advertiser lists, restrict ad data use and tighten Facebook privacy settings from one menu.
```

**Description** (at most 16,000 characters; plain text):

```text
FB Ad Disable & Privacy Hardener works through Facebook's own settings pages for you, in your own browser, while you are logged in. Choose what to tighten, press Start, and get a report of every step. It clicks the same controls you would click by hand, and nothing else.

WHAT IT DOES
• List-based advertisers: advertisers and data brokers that uploaded a contact list with your details are switched to "Don't allow", so they cannot use that list to show you ads or to leave you out of them.
• Advertisers you saw ads from: "Hide ads" for every advertiser Facebook lists for you.
• Ad data settings: activity from ad partners not used; employer, job title, education and relationship status not used for ads; ads in other apps off; social interactions in ads "Only me".
• Ad topics: every topic Facebook lists for you set to "See less".
• Special ad topics: alcohol, parenting, pets, social issues and politics, gambling, and body weight control set to "See less".
• Off-Meta activity: where Facebook still offers it, clear the history, and optionally disconnect future activity.
• AI features: switches off the AI settings Facebook lets you switch off, and lists the ones you have to change by hand.
• Privacy level, Default, Moderate or Max: who can see your future and past posts and your friends list, who can look you up by email or phone, follow you, comment on your posts, post on your profile, tag you, and share your posts to their stories.

HOW IT WORKS
• Open Facebook and click the toolbar icon. A menu opens on the page: tick the tasks, pick a level, press Start.
• Dry run: visits every page and reports what it would change, without changing anything. Recommended for the first run.
• Two progress bars, a live table of advertisers and topics, and a log show how far it is.
• The report lists every step as Changed, Already set, Dry run or Needs manual check, with a link to the page and the value to set when you have to do it by hand.
• A setting is never loosened: when yours is already stricter than the chosen level, it is left as it is.
• Advertisers and topics already done are remembered, so later runs only handle the new ones.
• Export the advertiser and topic tables as CSV, save the log, and export a backup file to move your data to another browser.

YOUR DATA
• No server, no account, no analytics, no ads. Nothing is sent to the developer or to anyone else.
• What it reads and remembers stays in your browser's storage. "Forget them" in the menu clears the database; removing the extension deletes everything.
• It runs only on www.facebook.com, web.facebook.com and accountscenter.facebook.com, and does nothing until you open its menu.
• Open source under the MIT licence: https://github.com/privaterra/fb-ad-disable

GOOD TO KNOW
• Facebook changes its pages often. The extension finds controls by their English text, so set Facebook to English (US) for the run. A step it cannot complete is not guessed at: it is listed as "Needs manual check".
• Opening many Facebook pages in a row can make Facebook answer "Something went wrong" for a while (rate limiting). If that happens, wait a few hours and run it again: what is done is remembered.
• "Limit past posts" and clearing off-Meta activity cannot be undone in one click.
• Facebook may ask for your password before some changes. The extension cannot enter it; those steps are listed for you to do by hand.

Not affiliated with or endorsed by Meta Platforms, Inc. Facebook is a trademark of Meta Platforms, Inc.
```

**Category:** Make Chrome Yours → **Privacy & Security**

**Language:** English (United States)

### Graphic assets

All images are in [`store/`](store/), drawn by `npm run store-assets` from the real panel running against the test pages. The Facebook pages behind the panel are hidden, so nothing in them imitates Facebook.

| Field | File | Size | Required |
| --- | --- | --- | --- |
| Store icon | `store/icon-128.png` (the same as `icons/icon-128.png`) | 128×128 PNG, artwork inside the 96×96 centre, transparent around it | Yes |
| Screenshot 1 | `store/screenshot-1-menu.png`: "Choose what to tighten" | 1280×800 | Yes, at least one |
| Screenshot 2 | `store/screenshot-2-progress.png`: "Every advertiser, one by one" | 1280×800 | |
| Screenshot 3 | `store/screenshot-3-report.png`: "A report of every step" | 1280×800 | |
| Screenshot 4 | `store/screenshot-4-topics.png`: "Ad topics: See less" | 1280×800 | |
| Screenshot 5 | `store/screenshot-5-levels.png`: "Default, Moderate or Max" | 1280×800 | |
| Small promo tile | `store/promo-small-440x280.png` | 440×280 | No |
| Marquee promo tile | `store/promo-marquee-1400x560.png` | 1400×560 | No |
| YouTube video | none | | No |

Upload the screenshots in the order above: the store shows them in upload order.

### Additional fields

| Field | Value |
| --- | --- |
| Official URL | Leave empty. It only accepts a site verified in Google Search Console. |
| Homepage URL | `https://github.com/privaterra/fb-ad-disable` |
| Support URL | `https://github.com/privaterra/fb-ad-disable/issues` |
| Mature content | Off |

## Privacy practices tab

### Single purpose

```text
Changes the user's own Facebook ad and privacy settings for them. At the user's request, it works through Facebook's settings pages in the user's browser and clicks the same controls the user would click by hand (advertiser list opt-outs, hidden advertisers, ad topics, ad data settings, post and profile audience settings), then reports what it changed.
```

### Permission justifications

The dashboard lists each permission from `manifest.json`. Paste the matching text.

**storage**

```text
Keeps, in chrome.storage.local only: the run in progress, so it continues after Facebook reloads the page during a run; the user's chosen options; when each task last ran and how it ended; and, if the user leaves the option on, the advertisers and ad topics already processed, so later runs skip them. Nothing is transmitted. The user can clear the database with "Forget them" in the menu, and removing the extension deletes all of it.
```

**activeTab**

```text
Used only when the user clicks the toolbar icon on a Facebook tab that was open before the extension was installed, so the content script is not in it yet. activeTab gives temporary access to that one tab so the extension's own script can be loaded and its menu opened. No other tab is accessed.
```

**scripting**

```text
Used together with activeTab, only in the case above: chrome.scripting.executeScript loads the extension's own packaged file fb-ad-disable.js into the current Facebook tab. It never runs remote or dynamically built code.
```

**Host permissions** (the content script's matches: `https://www.facebook.com/*`, `https://web.facebook.com/*`, `https://accountscenter.facebook.com/*`)

```text
The extension's single purpose is to change the user's Facebook ad and privacy settings, and those settings are on these three hosts: www.facebook.com and web.facebook.com (Settings & privacy) and accountscenter.facebook.com (Ad preferences, Accounts Center). The content script runs only there and stays idle until the user opens its menu from the toolbar icon. It needs to read the settings pages to find the controls and to click them.
```

### Remote code

Select **No, I am not using remote code.** All code is in the package; the extension loads no script from the network and does not use `eval` or `new Function`.

### Data usage

The dashboard asks which kinds of user data the extension collects. Google counts data that is only processed or stored on the user's device as well, so two boxes apply.

| Data type | Tick | Why |
| --- | --- | --- |
| Personally identifiable information | **Yes** | Where Accounts Center lists your accounts for a setting, their names (for example your Facebook name and Instagram username) are read and can appear in the log kept in the browser. |
| Health information | No | |
| Financial and payment information | No | |
| Authentication information | No | It never reads passwords, cookies or login data. |
| Personal communications | No | It does not open messages, posts or email. |
| Location | No | |
| Web history | No | It records only the Facebook settings pages it opens itself, not your browsing. |
| User activity | No | It does not record your clicks, keystrokes or scrolling; it only makes its own clicks. |
| Website content | **Yes** | It reads the text of Facebook's settings pages: setting values, advertiser names and details, ad topic names. |

Tick all three certifications:

- [x] I do not sell or transfer user data to third parties, outside of the approved use cases.
- [x] I do not use or transfer user data for purposes that are unrelated to my item's single purpose.
- [x] I do not use or transfer user data to determine creditworthiness or for lending purposes.

### Privacy policy URL

```text
https://github.com/privaterra/fb-ad-disable/blob/main/PRIVACY.md
```

It opens once this version is merged into `main`. The policy includes the Limited Use statement that the User Data Policy asks for.

## Distribution tab

| Field | Value |
| --- | --- |
| Payments | Free |
| Visibility | **Public**. Or **Unlisted** first, to try the published item from a link before anyone can find it. |
| Regions | All regions |

## Notes for the reviewer

If the dashboard offers a place for test instructions, paste:

```text
The extension needs a Facebook account; any account works. To try it without changing anything: open https://www.facebook.com logged in, click the extension's toolbar icon, tick "Dry run" in the menu that opens, choose one or two tasks (for example "Restrict ad data settings"), and press Start. The extension visits the settings pages and reports what it would change. Source code, with the same fb-ad-disable.js as in the package: https://github.com/privaterra/fb-ad-disable
```

## After it is published

- Link the store page from the README and from [INSTALL.md](INSTALL.md).
- For each new version: bump the version (see Publishing a release in the README), `npm run build`, then Dashboard → the item → **Package** → **Upload new package**, and submit for review. Update the screenshots when the panel has changed, and this file when the permissions, the data the extension reads, or the privacy policy change.
- Answer reviews and support questions from the dashboard's support hub, or point them to the GitHub issues.
